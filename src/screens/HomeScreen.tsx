import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Image,
} from 'react-native';
import {createApiClient} from '../api/client';
import HomeHeader from '../components/HomeHeader';

type HomeSection = {
  title: string;
  type: string;
  products?: any[];
  deals?: any[];
  banners?: any[];
};

const HomeScreen = () => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await createApiClient().get('/api/home');
      setData(response.data);
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Failed to load home');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#6f5ef7" />
        <Text style={styles.loadingText}>Loading storefront...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>{error}</Text>
        <TouchableOpacity style={styles.retry} onPress={load}>
          <Text style={styles.retryText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={{paddingBottom: 32}}>
      <HomeHeader userName={data?.userName} />
      <View style={styles.quickActions}>
        {data?.quickActions?.map((item: any) => (
          <View key={item.title} style={styles.quickCard}>
            <Text style={styles.quickTitle}>{item.title}</Text>
          </View>
        ))}
      </View>
      <View style={styles.searchRow}>
        <TextInput placeholder="Search products" style={styles.searchInput} />
        <View style={styles.searchIcons}>
          <View style={styles.iconBubble} />
          <View style={styles.iconBubble} />
          <View style={styles.iconBubble} />
        </View>
      </View>
      <View style={styles.deliveryPill}>
        <Text style={styles.deliveryText}>{data?.deliveryText}</Text>
      </View>
      <View style={styles.heroRow}>
        {data?.heroCards?.map((card: any) => (
          <View key={card.title} style={styles.heroCard}>
            <Text style={styles.heroTitle}>{card.title}</Text>
            <Text style={styles.heroSubtitle}>{card.subtitle}</Text>
            <Image source={{uri: card.imageUrl}} style={styles.heroImage} />
          </View>
        ))}
      </View>
      {data?.sections?.map((section: HomeSection) => (
        <View key={section.title} style={styles.section}>
          <Text style={styles.sectionTitle}>{section.title}</Text>
          {section.type === 'PRODUCT_ROW' && (
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {section.products?.map(product => (
                <View key={product.id} style={styles.productCard}>
                  <Image source={{uri: product.imageUrl}} style={styles.productImage} />
                  <Text style={styles.productTitle}>{product.title}</Text>
                  <Text style={styles.productPrice}>₹{product.price}</Text>
                </View>
              ))}
            </ScrollView>
          )}
          {section.type === 'DEAL_GRID' && (
            <View style={styles.dealGrid}>
              {section.deals?.map(deal => (
                <View key={deal.id} style={styles.dealCard}>
                  <Image source={{uri: deal.imageUrl}} style={styles.dealImage} />
                  <Text style={styles.dealTag}>{deal.tag}</Text>
                  <Text style={styles.dealPct}>{deal.offPct}% OFF</Text>
                </View>
              ))}
            </View>
          )}
          {section.type === 'BANNER' && (
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {section.banners?.map(banner => (
                <Image key={banner.id} source={{uri: banner.imageUrl}} style={styles.bannerImage} />
              ))}
            </ScrollView>
          )}
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#f7f7fb', padding: 20},
  center: {flex: 1, justifyContent: 'center', alignItems: 'center'},
  loadingText: {marginTop: 12, color: '#666'},
  error: {color: '#c92a2a', marginBottom: 12},
  retry: {backgroundColor: '#6f5ef7', padding: 12, borderRadius: 12},
  retryText: {color: '#fff', fontWeight: '600'},
  quickActions: {flexDirection: 'row', gap: 12, marginBottom: 16},
  quickCard: {backgroundColor: '#fff', padding: 12, borderRadius: 12, flex: 1},
  quickTitle: {fontWeight: '600'},
  searchRow: {flexDirection: 'row', alignItems: 'center', marginBottom: 12},
  searchInput: {flex: 1, backgroundColor: '#fff', padding: 12, borderRadius: 12, marginRight: 12},
  searchIcons: {flexDirection: 'row', gap: 8},
  iconBubble: {width: 28, height: 28, borderRadius: 14, backgroundColor: '#e0ddff'},
  deliveryPill: {alignSelf: 'flex-start', backgroundColor: '#e8ffe6', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, marginBottom: 16},
  deliveryText: {color: '#1f8a70', fontWeight: '600'},
  heroRow: {flexDirection: 'row', gap: 12, marginBottom: 16},
  heroCard: {flex: 1, backgroundColor: '#fff', borderRadius: 16, padding: 12},
  heroTitle: {fontWeight: '700'},
  heroSubtitle: {color: '#666', marginBottom: 8},
  heroImage: {width: '100%', height: 80, borderRadius: 12},
  section: {marginBottom: 20},
  sectionTitle: {fontSize: 18, fontWeight: '700', marginBottom: 12},
  productCard: {width: 140, backgroundColor: '#fff', borderRadius: 12, padding: 10, marginRight: 12},
  productImage: {width: '100%', height: 80, borderRadius: 10, marginBottom: 6},
  productTitle: {fontSize: 12, fontWeight: '600'},
  productPrice: {marginTop: 4, fontWeight: '700'},
  dealGrid: {flexDirection: 'row', flexWrap: 'wrap', gap: 12},
  dealCard: {width: '47%', backgroundColor: '#fff', borderRadius: 12, padding: 10},
  dealImage: {width: '100%', height: 80, borderRadius: 10, marginBottom: 6},
  dealTag: {fontWeight: '600'},
  dealPct: {color: '#d9480f', fontWeight: '700'},
  bannerImage: {width: 240, height: 120, borderRadius: 16, marginRight: 12}
});

export default HomeScreen;