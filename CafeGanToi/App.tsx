import React, { useMemo, useState } from 'react';
import {
  Alert,
  Dimensions,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

type Product = {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  emoji: string;
  accent: string;
  badge?: string;
};

const products: Product[] = [
  { id: 1, name: 'Cà phê sữa đá', description: 'Cà phê đậm đà, sữa tươi béo nhẹ', price: 39000, category: 'Cà phê', emoji: '☕', accent: '#E8CDB2', badge: 'Bán chạy' },
  { id: 2, name: 'Cold Brew cam', description: 'Cold brew thanh mát, cam tươi tự nhiên', price: 59000, category: 'Cold brew', emoji: '🍊', accent: '#F3CDA5' },
  { id: 3, name: 'Matcha latte', description: 'Matcha Nhật Bản, sữa tươi và kem mặn', price: 55000, category: 'Trà & Matcha', emoji: '🍵', accent: '#C9D8B5' },
  { id: 4, name: 'Bạc xỉu kem mặn', description: 'Cà phê nhẹ, sữa béo và kem muối biển', price: 49000, category: 'Cà phê', emoji: '🥛', accent: '#EAD4C4', badge: 'Mới' },
  { id: 5, name: 'Trà đào cam sả', description: 'Trà đào, cam vàng và sả thơm dịu', price: 45000, category: 'Trà trái cây', emoji: '🍑', accent: '#ECC0A3' },
  { id: 6, name: 'Chocolate đá xay', description: 'Socola đậm vị, kem whipping cacao', price: 65000, category: 'Đá xay', emoji: '🍫', accent: '#CDB3A0' },
];

const categories = ['Tất cả', 'Cà phê', 'Cold brew', 'Trà & Matcha', 'Trà trái cây', 'Đá xay'];

function formatPrice(price: number) {
  return `${price.toLocaleString('vi-VN')}đ`;
}

export default function App() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Tất cả');
  const [cart, setCart] = useState<Record<number, number>>({});
  const { width } = Dimensions.get('window');
  const isWide = width >= 900;

  const filteredProducts = useMemo(
    () =>
      products.filter((product) => {
        const matchesCategory = category === 'Tất cả' || product.category === category;
        const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase());
        return matchesCategory && matchesSearch;
      }),
    [category, search]
  );

  const cartCount = Object.values(cart).reduce((total, quantity) => total + quantity, 0);

  const addToCart = (productId: number) => {
    setCart((current) => ({ ...current, [productId]: (current[productId] ?? 0) + 1 }));
  };

  const checkout = () => {
    if (!cartCount) {
      Alert.alert('Giỏ hàng trống', 'Hãy chọn một món yêu thích nhé!');
      return;
    }
    Alert.alert('Đặt hàng thành công', 'Đơn cà phê của bạn sẽ sớm được pha chế.');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.page}>
        <View style={[styles.header, isWide && styles.headerWide]}>
          <View style={styles.brand}>
            <View style={styles.brandMark}><Text style={styles.brandMarkText}>C</Text></View>
            <Text style={styles.brandName}>CÀ PHÊ GẦN TÔI</Text>
          </View>

          {isWide && (
            <View style={styles.nav}>
              <Text style={[styles.navItem, styles.navActive]}>Thực đơn</Text>
              <Text style={styles.navItem}>Câu chuyện</Text>
              <Text style={styles.navItem}>Liên hệ</Text>
            </View>
          )}

          <Pressable style={styles.cartButton} onPress={checkout}>
            <Text style={styles.cartIcon}>▱</Text>
            <Text style={styles.cartText}>Giỏ hàng</Text>
            <View style={styles.cartBadge}><Text style={styles.cartBadgeText}>{cartCount}</Text></View>
          </Pressable>
        </View>

        <View style={[styles.hero, isWide && styles.heroWide]}>
          <View style={[styles.heroCopy, isWide && styles.heroCopyWide]}>
            <Text style={styles.eyebrow}>ĐẬM VỊ VIỆT NAM · GIAO TRONG 30 PHÚT</Text>
            <Text style={styles.heroTitle}>Khởi đầu ngày mới{'\n'}bằng một ly cà phê.</Text>
            <Text style={styles.heroSubtitle}>
              Cà phê rang xay hằng ngày, nguyên liệu tươi sạch và giao tận nơi.
            </Text>
            <View style={styles.searchRow}>
              <View style={styles.searchBox}>
                <Text style={styles.searchIcon}>⌕</Text>
                <TextInput
                  value={search}
                  onChangeText={setSearch}
                  placeholder="Tìm món yêu thích..."
                  placeholderTextColor="#9A8F86"
                  style={styles.searchInput}
                />
              </View>
              <Pressable
                style={styles.searchButton}
                onPress={() => setSearch(search.trim())}
              >
                <Text style={styles.searchButtonText}>Tìm kiếm</Text>
              </Pressable>
            </View>
            <View style={styles.trustRow}>
              <Text style={styles.trustItem}>★ 4.9/5</Text>
              <Text style={styles.trustDivider}>•</Text>
              <Text style={styles.trustItem}>Giao nhanh 30 phút</Text>
            </View>
          </View>

          {isWide && (
            <View style={styles.heroVisual}>
              <View style={styles.decorLine} />
              <View style={styles.coffeeCup}>
                <View style={styles.coffeeSurface}><View style={styles.coffeeShine} /></View>
                <View style={styles.cupHandle} />
              </View>
              <View style={styles.heroStamp}><Text style={styles.heroStampText}>RANG{'\n'}MỖI NGÀY</Text></View>
            </View>
          )}
        </View>

        <View style={[styles.content, isWide && styles.contentWide]}>
          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionKicker}>THỰC ĐƠN HÔM NAY</Text>
              <Text style={styles.sectionTitle}>Thức uống dành cho bạn</Text>
            </View>
            <Pressable><Text style={styles.viewAll}>Xem tất cả →</Text></Pressable>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryRow}
          >
            {categories.map((item) => (
              <Pressable
                key={item}
                onPress={() => setCategory(item)}
                style={[styles.categoryChip, category === item && styles.categoryChipActive]}
              >
                <Text style={[styles.categoryText, category === item && styles.categoryTextActive]}>
                  {item}
                </Text>
              </Pressable>
            ))}
          </ScrollView>

          <View style={styles.productGrid}>
            {filteredProducts.map((product) => (
              <View key={product.id} style={[styles.productCard, isWide ? styles.productCardWide : styles.productCardMobile]}>
                <View style={[styles.productVisual, { backgroundColor: product.accent }]}>
                  {product.badge && (
                    <View style={styles.productBadge}><Text style={styles.productBadgeText}>{product.badge}</Text></View>
                  )}
                  <Text style={styles.productEmoji}>{product.emoji}</Text>
                  <View style={styles.productShadow} />
                </View>
                <View style={styles.productInfo}>
                  <Text style={styles.productName} numberOfLines={1}>{product.name}</Text>
                  <Text style={styles.productDescription} numberOfLines={2}>{product.description}</Text>
                  <View style={styles.productBottom}>
                    <Text style={styles.productPrice}>{formatPrice(product.price)}</Text>
                    <Pressable
                      accessibilityLabel={`Thêm ${product.name} vào giỏ hàng`}
                      onPress={() => addToCart(product.id)}
                      style={styles.addButton}
                    >
                      <Text style={styles.addButtonText}>+</Text>
                    </Pressable>
                  </View>
                </View>
              </View>
            ))}
          </View>

          {filteredProducts.length === 0 && (
            <View style={styles.emptyState}>
              <Text style={styles.emptyEmoji}>☕</Text>
              <Text style={styles.emptyText}>Không tìm thấy món phù hợp</Text>
            </View>
          )}
        </View>

        <View style={[styles.promise, isWide && styles.promiseWide]}>
          <View style={styles.promiseItem}><Text style={styles.promiseIcon}>♨</Text><View><Text style={styles.promiseTitle}>Rang mới hằng ngày</Text><Text style={styles.promiseText}>Nguyên liệu luôn tươi mới</Text></View></View>
          <View style={styles.promiseItem}><Text style={styles.promiseIcon}>◷</Text><View><Text style={styles.promiseTitle}>Giao nhanh</Text><Text style={styles.promiseText}>Trong 30–45 phút</Text></View></View>
          <View style={styles.promiseItem}><Text style={styles.promiseIcon}>♢</Text><View><Text style={styles.promiseTitle}>Thanh toán dễ dàng</Text><Text style={styles.promiseText}>COD hoặc chuyển khoản</Text></View></View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FCFAF7' },
  page: { minWidth: 320, paddingBottom: 30 },
  header: {
    height: 76,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    backgroundColor: '#FCFAF7',
    borderBottomWidth: 1,
    borderBottomColor: '#EEE8E1',
  },
  headerWide: { height: 84, paddingHorizontal: 56 },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  brandMark: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#26372E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandMarkText: { color: '#F7F1E8', fontFamily: 'Georgia', fontSize: 24, fontWeight: '700' },
  brandName: { color: '#26372E', fontSize: 13, fontWeight: '800', letterSpacing: 1.2 },
  nav: { flexDirection: 'row', gap: 38 },
  navItem: { color: '#72675E', fontSize: 14, fontWeight: '600' },
  navActive: { color: '#26372E', borderBottomWidth: 2, borderBottomColor: '#26372E', paddingBottom: 7 },
  cartButton: {
    height: 44,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#DDD3C8',
    paddingHorizontal: 12,
  },
  cartIcon: { color: '#26372E', fontSize: 17 },
  cartText: { color: '#26372E', fontSize: 13, fontWeight: '700' },
  cartBadge: { width: 22, height: 22, borderRadius: 11, backgroundColor: '#26372E', alignItems: 'center', justifyContent: 'center' },
  cartBadgeText: { color: '#FFFFFF', fontSize: 11, fontWeight: '800' },
  hero: {
    minHeight: 390,
    backgroundColor: '#EDE2D4',
    paddingHorizontal: 20,
    paddingVertical: 42,
    overflow: 'hidden',
  },
  heroWide: {
    minHeight: 440,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 56,
  },
  heroCopy: { maxWidth: 610 },
  heroCopyWide: { width: '52%' },
  eyebrow: { color: '#846B51', fontSize: 11, fontWeight: '800', letterSpacing: 1.7, marginBottom: 14 },
  heroTitle: { color: '#26372E', fontFamily: 'Georgia', fontSize: 38, lineHeight: 48, fontWeight: '700' },
  heroSubtitle: { color: '#665B52', fontSize: 15, lineHeight: 24, marginTop: 12, maxWidth: 500 },
  searchRow: { flexDirection: 'row', marginTop: 24, gap: 8 },
  searchBox: {
    flex: 1,
    maxWidth: 380,
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    paddingHorizontal: 14,
  },
  searchIcon: { color: '#7F746B', fontSize: 23, marginRight: 7 },
  searchInput: { flex: 1, height: '100%', color: '#26372E', fontSize: 14 },
  searchButton: { height: 52, backgroundColor: '#26372E', borderRadius: 8, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 18 },
  searchButtonText: { color: '#FFFFFF', fontWeight: '800', fontSize: 13 },
  trustRow: { flexDirection: 'row', alignItems: 'center', marginTop: 16, gap: 8 },
  trustItem: { color: '#5D554D', fontSize: 12, fontWeight: '600' },
  trustDivider: { color: '#A69A8E' },
  heroVisual: { position: 'relative', flex: 1, height: 360, alignItems: 'center', justifyContent: 'center' },
  decorLine: { position: 'absolute', width: 330, height: 330, borderRadius: 165, borderWidth: 1, borderColor: '#CEBEA9' },
  coffeeCup: {
    width: 220,
    height: 180,
    borderBottomLeftRadius: 110,
    borderBottomRightRadius: 110,
    backgroundColor: '#F8F5EF',
    borderWidth: 12,
    borderTopWidth: 0,
    borderColor: '#F8F5EF',
    alignItems: 'center',
  },
  coffeeSurface: { position: 'absolute', top: -32, width: 220, height: 64, borderRadius: 110, backgroundColor: '#5A3A27', borderWidth: 10, borderColor: '#F8F5EF' },
  coffeeShine: { width: 70, height: 18, borderRadius: 10, backgroundColor: '#7A563E', marginTop: 8, marginLeft: 40, transform: [{ rotate: '-12deg' }] },
  cupHandle: { position: 'absolute', right: -70, top: 45, width: 88, height: 92, borderRadius: 46, borderWidth: 14, borderColor: '#F8F5EF' },
  heroStamp: { position: 'absolute', right: 28, bottom: 32, width: 78, height: 78, borderRadius: 39, backgroundColor: '#26372E', alignItems: 'center', justifyContent: 'center', transform: [{ rotate: '8deg' }] },
  heroStampText: { color: '#F8F5EF', fontSize: 10, lineHeight: 14, textAlign: 'center', fontWeight: '800', letterSpacing: 1 },
  content: { paddingHorizontal: 20, paddingTop: 38 },
  contentWide: { paddingHorizontal: 56, paddingTop: 48 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 18 },
  sectionKicker: { color: '#A28C78', fontSize: 10, fontWeight: '800', letterSpacing: 1.5, marginBottom: 6 },
  sectionTitle: { color: '#26372E', fontFamily: 'Georgia', fontSize: 25, fontWeight: '700' },
  viewAll: { color: '#4F6255', fontSize: 12, fontWeight: '800', paddingBottom: 3 },
  categoryRow: { gap: 8, paddingRight: 20, paddingBottom: 20 },
  categoryChip: { height: 38, borderRadius: 19, borderWidth: 1, borderColor: '#DED5CB', paddingHorizontal: 16, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFFFFF' },
  categoryChipActive: { backgroundColor: '#26372E', borderColor: '#26372E' },
  categoryText: { color: '#71665D', fontSize: 12, fontWeight: '700' },
  categoryTextActive: { color: '#FFFFFF' },
  productGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 14 },
  productCard: { backgroundColor: '#FFFFFF', borderRadius: 14, overflow: 'hidden', borderWidth: 1, borderColor: '#EEE8E1' },
  productCardWide: { width: '23.5%' },
  productCardMobile: { width: '48%' },
  productVisual: { height: 160, alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' },
  productEmoji: { fontSize: 72, zIndex: 2 },
  productShadow: { position: 'absolute', bottom: 25, width: 82, height: 12, borderRadius: 50, backgroundColor: 'rgba(58,42,31,0.12)' },
  productBadge: { position: 'absolute', zIndex: 3, top: 10, left: 10, backgroundColor: '#26372E', borderRadius: 12, paddingHorizontal: 9, paddingVertical: 5 },
  productBadgeText: { color: '#FFFFFF', fontSize: 9, fontWeight: '800' },
  productInfo: { padding: 13 },
  productName: { color: '#26372E', fontSize: 14, fontWeight: '800' },
  productDescription: { color: '#91867C', fontSize: 11, lineHeight: 16, marginTop: 5, minHeight: 32 },
  productBottom: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 10 },
  productPrice: { color: '#26372E', fontSize: 15, fontWeight: '900' },
  addButton: { width: 34, height: 34, borderRadius: 17, backgroundColor: '#26372E', alignItems: 'center', justifyContent: 'center' },
  addButtonText: { color: '#FFFFFF', fontSize: 22, lineHeight: 24, fontWeight: '500' },
  emptyState: { alignItems: 'center', paddingVertical: 50 },
  emptyEmoji: { fontSize: 46 },
  emptyText: { color: '#81766D', marginTop: 10 },
  promise: { marginHorizontal: 20, marginTop: 38, backgroundColor: '#26372E', borderRadius: 14, padding: 22, gap: 18 },
  promiseWide: { flexDirection: 'row', justifyContent: 'space-around', marginHorizontal: 56 },
  promiseItem: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  promiseIcon: { color: '#DDBF9D', fontSize: 27 },
  promiseTitle: { color: '#FFFFFF', fontSize: 12, fontWeight: '800' },
  promiseText: { color: '#BFC7C1', fontSize: 11, marginTop: 3 },
});
