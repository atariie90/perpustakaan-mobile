import React from 'react';
import { router } from 'expo-router';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView, } from 'react-native';

const Profile = () => {
  const borrowHistory = [
    {
      id: 1,
      title: 'The Great Gatsby',
      author: 'F. Scott Fitzgerald',
      borrowDate: '15 Jan 2025',
      returnDate: '25 Jan 2025',
      status: 'Selesai',
    },
    {
      id: 2,
      title: '1984',
      author: 'George Orwell',
      borrowDate: '28 Jan 2025',
      returnDate: '10 Feb 2025',
      status: 'Dipinjam',
    },
    {
      id: 3,
      title: 'Pride and Prejudice',
      author: 'Jane Austen',
      borrowDate: '5 Jan 2025',
      returnDate: '12 Jan 2025',
      status: 'Selesai',
    },
  ];

  const handleLogout = () => {
    router.replace('/login');
};

  return (
    <SafeAreaView style={styles.container}>
    
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.profileSection}>
          <View style={styles.avatarContainer}>
            <Text style={styles.avatarEmoji}>👤</Text>
          </View>
          <Text style={styles.userName}>Elmira Meisha Lestari</Text>
          <Text style={styles.userEmail}>elmira@email.com</Text>
          
          <View style={styles.statsContainer}>
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>12</Text>
              <Text style={styles.statLabel}>Wishlist</Text>
            </View>

            <View style={styles.statDivider} />

            <View style={styles.statBox}>
              <Text style={styles.statNumber}>3</Text>
              <Text style={styles.statLabel}>Sedang Dipinjam</Text>
            </View>

            <View style={styles.statDivider} />

            <View style={styles.statBox}>
              <Text style={styles.statNumber}>4</Text>
              <Text style={styles.statLabel}>Selesai Dipinjam</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Riwayat Peminjaman</Text>
          
          {borrowHistory.map((item) => (
            <View key={item.id} style={styles.historyCard}>
              <View style={styles.bookIconContainer}>
                <Text style={styles.bookIcon}>📚</Text>
              </View>
              <View style={styles.historyInfo}>
                <Text style={styles.historyTitle}>{item.title}</Text>
                <Text style={styles.historyAuthor}>{item.author}</Text>
                <View style={styles.dateContainer}>
                  <Text style={styles.dateText}>
                    📅 {item.borrowDate} - {item.returnDate}
                  </Text>
                </View>
              </View>
              <View style={styles.statusContainer}>
                {item.status === 'Selesai' ? (
                  <View style={styles.completedBadge}>
                    <Text style={styles.completedText}>✓ Selesai</Text>
                  </View>
                ) : (
                  <View style={styles.borrowedBadge}>
                    <Text style={styles.borrowedText}>Dipinjam</Text>
                  </View>
                )}
              </View>
            </View>
          ))}
        </View>

        <View style={styles.menuSection}>
          <TouchableOpacity style={styles.menuItem}>
            <Text style={styles.menuIcon}>⚙️</Text>
            <Text style={styles.menuText}>Setting</Text>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <Text style={styles.menuIcon}>❓</Text>
            <Text style={styles.menuText}>Bantuan</Text>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#FFE4E1',
  },
  backButton: {
    fontSize: 16,
    color: '#FFB6C1',
    fontWeight: '600',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FF69B4',
  },
  profileSection: {
    alignItems: 'center',
    paddingVertical: 32,
    paddingHorizontal: 20,
    backgroundColor: '#FFF0F5',
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#FFB6C1',
  },
  avatarContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#FFE4E1',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    borderWidth: 3,
    borderColor: '#FFB6C1',
  },
  avatarEmoji: {
    fontSize: 48,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FF69B4',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
    color: '#FFB6C1',
    marginBottom: 20,
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 16,
    width: '100%',
    borderWidth: 1,
    borderColor: '#FFB6C1',
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
  },
  statDivider: {
    width: 1,
    backgroundColor: '#FFB6C1',
    marginHorizontal: 16,
  },
  statNumber: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFB6C1',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#FF69B4',
  },
  section: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FF69B4',
    marginBottom: 16,
  },
  historyCard: {
    flexDirection: 'row',
    backgroundColor: '#FFF0F5',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FFB6C1',
  },
  bookIconContainer: {
    width: 50,
    height: 50,
    borderRadius: 8,
    backgroundColor: '#FFE4E1',
    justifyContent: 'center',
    alignItems: 'center',
  },
  bookIcon: {
    fontSize: 24,
  },
  historyInfo: {
    flex: 1,
    marginLeft: 12,
  },
  historyTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#FF69B4',
    marginBottom: 4,
  },
  historyAuthor: {
    fontSize: 13,
    color: '#FFB6C1',
    marginBottom: 6,
  },
  dateContainer: {
    backgroundColor: '#FFF',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  dateText: {
    fontSize: 11,
    color: '#FF69B4',
  },
  statusContainer: {
    marginLeft: 8,
  },
  completedBadge: {
    backgroundColor: '#98FB98',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  completedText: {
    color: '#228B22',
    fontSize: 11,
    fontWeight: 'bold',
  },
  borrowedBadge: {
    backgroundColor: '#FFB6C1',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  borrowedText: {
    color: '#FFF',
    fontSize: 11,
    fontWeight: 'bold',
  },
  menuSection: {
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF0F5',
    padding: 16,
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#FFB6C1',
  },
  menuIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  menuText: {
    flex: 1,
    fontSize: 16,
    color: '#FF69B4',
    fontWeight: '600',
  },
  menuArrow: {
    fontSize: 24,
    color: '#FFB6C1',
  },
  logoutButton: {
    backgroundColor: '#FFB6C1',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 20,
    alignItems: 'center',
    shadowColor: '#FFB6C1',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  logoutText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default Profile;