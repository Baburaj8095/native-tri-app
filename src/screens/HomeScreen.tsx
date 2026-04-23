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
      <View style={styles.topBar}>
        <Text style={styles.brand}>Demo App</Text>
        <View style={styles.locationPill}>
          <Text style={styles.locationText}>Deliver to {data?.userName || 'You'}</Text>
        </View>
      </View>
      <View style={styles.searchBar}>
        <TextInput placeholder="Search Amazon-like products" style={styles.searchInput} />
        <TouchableOpacity style={styles.searchButton}>
          <Text style={styles.searchButtonText}>🔍</Text>
        </TouchableOpacity>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryRow}>
        {data?.quickActions?.map((item: any) => (
          <View key={item.title} style={styles.categoryChip}>
            <Text style={styles.categoryText}>{item.title}</Text>
          </View>
        ))}
      </ScrollView>
      <View style={styles.heroBanner}>
        <Text style={styles.heroHeadline}>Up to 60% off | Deals for you</Text>
        <Image source={{uri: data?.heroCards?.[0]?.imageUrl}} style={styles.heroImage} />
      </View>
      {data?.sections?.map((section: HomeSection) => (
        <View key={section.title} style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <Text style={styles.sectionLink}>See all</Text>
          </View>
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
  container: {flex: 1, backgroundColor: '#f2f2f2', padding: 16},
  center: {flex: 1, justifyContent: 'center', alignItems: 'center'},
  loadingText: {marginTop: 12, color: '#666'},
  error: {color: '#c92a2a', marginBottom: 12},
  retry: {backgroundColor: '#6f5ef7', padding: 12, borderRadius: 12},
  retryText: {color: '#fff', fontWeight: '600'},
  topBar: {marginBottom: 12},
  brand: {fontSize: 20, fontWeight: '800', color: '#111', marginBottom: 6},
  locationPill: {alignSelf: 'flex-start', backgroundColor: '#fff', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16},
  locationText: {fontSize: 12, color: '#555'},
  searchBar: {flexDirection: 'row', backgroundColor: '#fff', borderRadius: 12, padding: 6, alignItems: 'center', marginBottom: 12},
  searchInput: {flex: 1, paddingHorizontal: 10, paddingVertical: 6},
  searchButton: {backgroundColor: '#ff9900', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 10},
  searchButtonText: {fontWeight: '700'},
  categoryRow: {marginBottom: 16},
  categoryChip: {backgroundColor: '#fff', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 14, marginRight: 10},
  categoryText: {fontSize: 12, fontWeight: '600'},
  heroBanner: {backgroundColor: '#fff', borderRadius: 16, padding: 12, marginBottom: 16},
  heroHeadline: {fontWeight: '700', marginBottom: 8},
  heroImage: {width: '100%', height: 140, borderRadius: 12, backgroundColor: '#eee'},
  section: {marginBottom: 20},
  sectionHeader: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12},
  sectionTitle: {fontSize: 18, fontWeight: '700'},
  sectionLink: {fontSize: 12, color: '#007185', fontWeight: '600'},
  productCard: {width: 150, backgroundColor: '#fff', borderRadius: 12, padding: 10, marginRight: 12},
  productImage: {width: '100%', height: 90, borderRadius: 10, marginBottom: 6},
  productTitle: {fontSize: 12, fontWeight: '600'},
  productPrice: {marginTop: 4, fontWeight: '700'},
  dealGrid: {flexDirection: 'row', flexWrap: 'wrap', gap: 12},
  dealCard: {width: '47%', backgroundColor: '#fff', borderRadius: 12, padding: 10},
  dealImage: {width: '100%', height: 90, borderRadius: 10, marginBottom: 6},
  dealTag: {fontWeight: '600'},
  dealPct: {color: '#d9480f', fontWeight: '700'},
  bannerImage: {width: 260, height: 130, borderRadius: 16, marginRight: 12}
});

export default HomeScreen;