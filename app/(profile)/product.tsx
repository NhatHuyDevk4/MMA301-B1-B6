
import { getProducts } from "@/services/product";
import commonStyles from "@/styles/common";
import productStylesScreen from "@/styles/product";
import { Image } from "expo-image";
import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Text, View } from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";


interface Product {
    id: number;
    image: string;
    title: string;
    description: string;
    price: number;
}


export default function ProductScreen() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(false);

    const [refreshing, setRefreshing] = useState(false);

    const onRefresh = async () => {
        setRefreshing(true);
        await fetchProducts();
        setRefreshing(false);
    }

    const fetchProducts = async () => {
        try {
            setLoading(true);
            const data = await getProducts();
            setProducts(data);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchProducts();
    }, []);


    console.log(products);

    return (
        <SafeAreaView
            style={commonStyles.container}
        >
            {loading ?
                (
                    <ActivityIndicator size="large" color="#0000ff" />
                )
                :
                (

                    <FlatList
                        refreshing={refreshing} // pull to refresh
                        onRefresh={onRefresh} // onRefresh hàm xử lý kéo xuống
                        contentContainerStyle={productStylesScreen.listContent}
                        data={products}
                        renderItem={({ item }) =>
                            <View
                                style={productStylesScreen.card}
                            >
                                <View style={productStylesScreen.imageWrrapper}>
                                    <Image
                                        source={{ uri: item.image }}
                                        style={productStylesScreen.image}
                                        transition={150}
                                    />
                                </View>
                                <View
                                    style={productStylesScreen.info}
                                >
                                    <Text style={productStylesScreen.title}>
                                        {item.title}
                                    </Text>
                                    <Text
                                        numberOfLines={2}
                                        ellipsizeMode="tail" // nếu vượt quá 2 dòng thì sẽ hiển thị ...
                                        style={productStylesScreen.desc}
                                    >
                                        {item.description}
                                    </Text>

                                    <View>
                                        <Text style={productStylesScreen.price}>{item.price}$</Text>
                                    </View>
                                </View>
                            </View>
                        }
                        keyExtractor={(item) => String(item.id)}
                    />
                )}
        </SafeAreaView>
    );
}


