import { Product } from "@/interface/products";
import { getProductsDetail } from "@/services/product";
import { Image } from "expo-image";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function ProductDetailScreen() {
    const [product, setProduct] = useState<Product | null>(null);
    const { _id } = useLocalSearchParams<{ _id: string }>();
    console.log("id", _id);
    const fetchProductById = async (productId?: string) => {
        if (!productId) {
            return; 
        }
        try {
            const res = await getProductsDetail(_id);
            console.log("res", res.data);
            setProduct(res.data);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchProductById(_id);
    }, [_id]);

    return (
        <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
            <View style={styles.card}>
                <View style={styles.imageWrapper}>
                    <Image
                        source={product?.images[0] ? { uri: product.images[0] } : undefined}
                        style={styles.image}
                        contentFit="contain"
                    />
                </View>

                <View style={styles.info}>
                    <Text style={styles.label}>Product ID</Text>
                    <Text style={styles.id}>{_id}</Text>

                    <Text style={styles.title}>{product?.name || "Loading..."}</Text>
                    <Text style={styles.price}>${product?.price?.toFixed(2) || "--"}</Text>
                    <Text style={styles.title}>{product?.slug || "--"}</Text>
                    <Text style={styles.desc} numberOfLines={5}>
                        {product?.description || "Đang tải mô tả sản phẩm."}
                    </Text>
                    <Text style={styles.label}>Category: {product?.category.name || "--"}</Text>
                </View>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: "#f5f7fb",
    },
    content: {
        padding: 18,
        paddingBottom: 32,
    },
    card: {
        backgroundColor: "#fff",
        borderRadius: 18,
        padding: 18,
        gap: 14,
        shadowColor: "#000",
        shadowOpacity: 0.08,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: 4 },
        elevation: 4,
    },
    imageWrapper: {
        width: "100%",
        height: 260,
        borderRadius: 14,
        backgroundColor: "#f0f2f7",
        overflow: "hidden",
        alignItems: "center",
        justifyContent: "center",
    },
    image: {
        width: "100%",
        height: "100%",
    },
    info: {
        gap: 6,
    },
    label: {
        fontSize: 12,
        color: "#8a8a8a",
        letterSpacing: 0.4,
        textTransform: "uppercase",
    },
    id: {
        fontSize: 14,
        color: "#1d1d1d",
        marginBottom: 4,
    },
    title: {
        fontSize: 20,
        fontWeight: "700",
        color: "#111",
        lineHeight: 26,
    },
    price: {
        fontSize: 18,
        fontWeight: "800",
        color: "#0e9f6e",
    },
    desc: {
        fontSize: 14,
        color: "#4b5563",
        lineHeight: 20,
    },
});