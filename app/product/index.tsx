import { Category } from "@/interface/category";
import { Product } from "@/interface/products";
import { getCategoryProducts } from "@/services/categoryProduct";
import { createProductServices, deleteProductServices, getProducts } from "@/services/product";
import commonStyles from "@/styles/common";
import productStylesScreen from "@/styles/product";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Picker } from "@react-native-picker/picker";
import { Image } from "expo-image";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    Alert,
    FlatList,
    Modal,
    Pressable,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { Swipeable } from "react-native-gesture-handler";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ProductScreen() {
    const [products, setProducts] = useState<Product[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(false);
    const [refreshing, setRefreshing] = useState(false);
    const [visible, setVisible] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
    const [imageUrl, setImageUrl] = useState("");

    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [loadingMore, setLoadingMore] = useState(false);

    const [error, setError] = useState<string | null>(null);

    const [newProduct, setNewProduct] = useState({
        name: "",
        description: "",
        price: "",
    });

    const fetchProducts = async (pageNumber = 1, isLoadMore = false) => {
        try {
            if (isLoadMore) {
                setLoadingMore(true);
            } else {
                setLoading(true);
            }

            const data = await getProducts({
                page: pageNumber,
                limit: 5
            })

            console.log("data", data);
            const newItems = data.data.items;
            const pagination = data.data.pagination;

            setTotalPages(pagination.totalPages);
            setPage(pagination.page);

            if (isLoadMore) {
                setProducts(prev => [...prev, ...newItems]);
                setError(null);
            } else {
                setProducts(newItems);
            }

        } catch (error) {
            if (error.response?.status === 429) {
                console.log("Quá nhiều yêu cầu. Vui lòng thử lại sau.");
                setError("Quá nhiều yêu cầu. Vui lòng thử lại sau.");
            }
            console.log(error);
        } finally {
            setLoading(false);
            setLoadingMore(false);
        }
    };

    const loadMore = () => {
        if (page < totalPages && !loadingMore) {
            fetchProducts(page + 1, true);
        }
    }

    const fetchCategoryProducts = async () => {
        try {
            const data = await getCategoryProducts();
            setCategories(data.data);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    }

    const onRefresh = async () => {
        setRefreshing(true);
        await fetchProducts(1);
        setRefreshing(false);
    };

    const logout = async () => {
        await AsyncStorage.removeItem('access_token');
        router.replace('/login');
    }


    const createProduct = async () => {
        if (imageUrl.trim() && !/^https?:\/\/.+/i.test(imageUrl.trim()))
            return console.log("URL ảnh không hợp lệ (phải bắt đầu bằng http/https)");
        try {

            const res = await createProductServices({
                name: newProduct.name,
                description: newProduct.description,
                price: Number(newProduct.price),
                category: selectedCategory,
                slug: newProduct.name.toLowerCase().replace(/ /g, '-'),
                image: imageUrl.trim() ? [imageUrl.trim()] : [],
            });
            setVisible(false);
            fetchProducts();

            setNewProduct({
                name: "",
                description: "",
                price: "",
            })
            setSelectedCategory(null);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    }

    const deleteProduct = async (_id: string) => {
        Alert.alert(
            "Xác nhận",
            "Bạn có chắc muốn xóa sản phẩm này không?",
            [
                {
                    text: "Hủy",
                    style: "cancel"
                },
                {
                    text: "Xóa",
                    style: "destructive",
                    onPress: async () => {
                        try {
                            const res = await deleteProductServices(_id);
                            console.log(res);
                            fetchProducts();
                        } catch (error) {
                            console.log(error);
                        } finally {
                            setLoading(false);
                        }
                    }
                }
            ],
            { cancelable: true } // cho phép hủy bằng cách chạm ra ngoài
        )
    }


    useEffect(() => {
        fetchProducts();
        fetchCategoryProducts();
    }, []);


    const renderRightActions = (item: Product) => {
        return (
            <TouchableOpacity
                style={{
                    justifyContent: "center",
                    alignItems: "center",
                }}
                onPress={() => deleteProduct(item._id)}
            >
                <Text>
                    <Ionicons name="trash" size={24} color="red" />
                </Text>
            </TouchableOpacity>
        )
    }

    return (
        <SafeAreaView style={commonStyles.container}>
            {/* NÚT TẠO SẢN PHẨM */}
            <Pressable
                style={productStylesScreen.createBtn}
                onPress={() => setVisible(true)}
            >
                <Text style={productStylesScreen.createBtnText}>
                    + Tạo sản phẩm
                </Text>
            </Pressable>

            <View>
                {error && (
                    <Text style={{ color: "red", textAlign: "center", marginBottom: 10 }}>
                        {error}
                    </Text>
                )}
            </View>

            {loading ? (
                <ActivityIndicator size="large" color="#0000ff" />
            ) : (
                <FlatList
                    data={products}
                    refreshing={refreshing}
                    onRefresh={onRefresh}
                    onEndReached={loadMore} // gọi khi cuộn đến cuối danh sách
                    onEndReachedThreshold={0.1} // gọi loadMore khi còn 50% khoảng cách đến cuối danh sách
                    ListFooterComponent={
                        loadingMore ? <ActivityIndicator size="small" /> : null
                    }
                    contentContainerStyle={productStylesScreen.listContent}
                    keyExtractor={(item) => String(item._id)}
                    renderItem={({ item }) => (
                        <Swipeable
                            friction={2} // độ nhạy khi vuốt
                            rightThreshold={40} // khoảng cách vuốt để kích hoạt hành động
                            overshootRight={false} // không cho phép vuốt quá giới hạn
                            renderRightActions={() => renderRightActions(item)}
                        >
                            <Pressable
                                style={productStylesScreen.card}
                                onPress={() =>
                                    router.push({
                                        pathname: "/product/[id]",
                                        params: { _id: String(item._id) },
                                    })
                                }
                            >
                                <View style={productStylesScreen.imageWrrapper}>
                                    <Image
                                        source={{ uri: item.images?.[0] }}
                                        style={productStylesScreen.image}
                                    />
                                </View>

                                <View style={productStylesScreen.info}>
                                    <Text style={productStylesScreen.title}>{item.name}</Text>
                                    <Text
                                        numberOfLines={2}
                                        style={productStylesScreen.desc}
                                    >
                                        {item.description}
                                    </Text>
                                    <Text style={productStylesScreen.price}>
                                        {item.price}$
                                    </Text>
                                </View>


                            </Pressable>
                        </Swipeable>
                    )}
                />
            )}

            {/* POPUP TẠO SẢN PHẨM */}
            <Modal visible={visible} transparent animationType="fade">
                <View style={productStylesScreen.modalOverlay}>
                    <View style={productStylesScreen.modalContainer}>
                        <Text style={productStylesScreen.modalTitle}>
                            Tạo sản phẩm mới
                        </Text>

                        <TextInput
                            placeholder="Tên sản phẩm"
                            style={productStylesScreen.input}
                            value={newProduct.name}
                            onChangeText={(text) =>
                                setNewProduct({ ...newProduct, name: text })
                            }
                        />

                        <TextInput
                            placeholder="Mô tả"
                            style={productStylesScreen.input}
                            value={newProduct.description}
                            onChangeText={(text) =>
                                setNewProduct({ ...newProduct, description: text })
                            }
                        />

                        <TextInput
                            placeholder="Giá"
                            keyboardType="numeric"
                            style={productStylesScreen.input}
                            value={newProduct.price}
                            onChangeText={(text) =>
                                setNewProduct({ ...newProduct, price: text })
                            }
                        />

                        <View style={productStylesScreen.pickerWrapper}>
                            <Picker
                                selectedValue={selectedCategory}
                                onValueChange={(itemValue) => setSelectedCategory(itemValue)}
                            >
                                <Picker.Item label="-- Chọn danh mục --" value={null} />

                                {categories.map((cat) => (
                                    <Picker.Item
                                        key={cat._id}
                                        label={cat.name}
                                        value={cat._id}
                                    />
                                ))}
                            </Picker>
                        </View>

                        <View>
                            <TextInput style={{
                                borderWidth: 1,
                                borderColor: "#ccc",
                                borderRadius: 8,
                                padding: 10,
                                marginBottom: 15,
                            }} placeholder="Ảnh" value={imageUrl} onChangeText={setImageUrl} />
                        </View>

                        <View style={productStylesScreen.modalActions}>
                            <TouchableOpacity
                                style={productStylesScreen.btnPrimary}
                                onPress={() => createProduct()}
                            >
                                <Text style={productStylesScreen.btnPrimaryText}>
                                    Lưu
                                </Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={productStylesScreen.btnCancel}
                                onPress={() => setVisible(false)}
                            >
                                <Text style={productStylesScreen.btnCancelText}>
                                    Huỷ
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>

            <TouchableOpacity onPress={() => logout()}>
                <Text>Logout</Text>
            </TouchableOpacity>

        </SafeAreaView >
    );
}

