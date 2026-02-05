import React, { useState } from 'react';
import { router } from 'expo-router';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView, Image, } from 'react-native';

const Home = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');

  const categories = ['Semua', 'Fiksi', 'Non-Fiksi', 'Romance', 'Thriller', 'Sci-Fi'];

  const forYouBooks = [
    { id: 1, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', genre: 'Fiksi' },
    { id: 2, title: 'Pride and Prejudice', author: 'Jane Austen', genre: 'Romance' },
    { id: 3, title: 'To Kill a Mockingbird', author: 'Harper Lee', genre: 'Fiksi' },
  ];

  const availableBooks = [
    { id: 4, title: '1984', author: 'George Orwell', genre: 'Sci-Fi', available: true },
    { id: 5, title: 'The Hobbit', author: 'J.R.R. Tolkien', genre: 'Fiksi', available: true },
    { id: 6, title: 'Harry Potter', author: 'J.K. Rowling', genre: 'Fiksi', available: true },
    { id: 7, title: 'The Da Vinci Code', author: 'Dan Brown', genre: 'Thriller', available: false },
    { id: 8, title: 'Sapiens', author: 'Yuval Noah Harari', genre: 'Non-Fiksi', available: true },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Litaru</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Find Book...🔍"
            placeholderTextColor="#FFC0CB"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        <View style={styles.categorySection}>
          <Text style={styles.sectionTitle}>Kategori</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {categories.map((category) => (
              <TouchableOpacity
                key={category}
                style={[
                  styles.categoryChip,
                  selectedCategory === category && styles.categoryChipActive,
                ]}
                onPress={() => setSelectedCategory(category)}>
                <Text
                  style={[
                    styles.categoryText,
                    selectedCategory === category && styles.categoryTextActive,
                  ]}>
                  {category}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>For You ✨</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {forYouBooks.map((book) => (
              <View key={book.id} style={styles.forYouCard}>
                <View style={styles.bookCover}>
                  <Text style={styles.bookEmoji}>📖</Text>
                </View>
                <Text style={styles.bookTitle} numberOfLines={2}>
                  {book.title}
                </Text>
                <Text style={styles.bookAuthor} numberOfLines={1}>
                  {book.author}
                </Text>
                <View style={styles.genreTag}>
                  <Text style={styles.genreText}>{book.genre}</Text>
                </View>
              </View>
            ))}
          </ScrollView>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Buku Tersedia</Text>
          {availableBooks.map((book) => (
            <View key={book.id} style={styles.availableBookCard}>
              <View style={styles.bookCoverSmall}>
                <Text style={styles.bookEmojiSmall}>📕</Text>
              </View>
              <View style={styles.bookInfo}>
                <Text style={styles.bookTitleSmall}>{book.title}</Text>
                <Text style={styles.bookAuthorSmall}>{book.author}</Text>
                <View style={styles.genreTagSmall}>
                  <Text style={styles.genreTextSmall}>{book.genre}</Text>
                </View>
              </View>
              <View style={styles.availabilityContainer}>
                {book.available ? (
                  <View style={styles.availableBadge}>
                    <Text style={styles.availableText}>Tersedia</Text>
                  </View>
                ) : (
                  <View style={styles.unavailableBadge}>
                    <Text style={styles.unavailableText}>Dipinjam</Text>
                  </View>
                )}
              </View>
            </View>
          ))}
        </View>

        <View style={{ height: 20 }} />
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
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFB6C1',
  },
  profileIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFF0F5',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFB6C1',
  },
  profileIconText: {
    fontSize: 20,
  },
  searchContainer: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  searchInput: {
    backgroundColor: '#FFF0F5',
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    color: '#FF69B4',
    borderWidth: 1,
    borderColor: '#FFB6C1',
  },
  categorySection: {
    paddingVertical: 12,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FF69B4',
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  categoryChip: {
    backgroundColor: '#FFF0F5',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    marginLeft: 12,
    borderWidth: 1,
    borderColor: '#FFB6C1',
  },
  categoryChipActive: {
    backgroundColor: '#FFB6C1',
  },
  categoryText: {
    color: '#FF69B4',
    fontSize: 14,
    fontWeight: '600',
  },
  categoryTextActive: {
    color: '#FFF',
  },
  section: {
    paddingVertical: 16,
  },
  forYouCard: {
    width: 140,
    backgroundColor: '#FFF0F5',
    borderRadius: 12,
    padding: 12,
    marginLeft: 16,
    borderWidth: 1,
    borderColor: '#FFB6C1',
  },
  bookCover: {
    width: '100%',
    height: 120,
    backgroundColor: '#FFE4E1',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  bookEmoji: {
    fontSize: 48,
  },
  bookTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FF69B4',
    marginBottom: 4,
  },
  bookAuthor: {
    fontSize: 12,
    color: '#FFB6C1',
    marginBottom: 8,
  },
  genreTag: {
    backgroundColor: '#FFB6C1',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  genreText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: '600',
  },
  availableBookCard: {
    flexDirection: 'row',
    backgroundColor: '#FFF0F5',
    borderRadius: 12,
    padding: 12,
    marginHorizontal: 20,
    marginBottom: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FFB6C1',
  },
  bookCoverSmall: {
    width: 60,
    height: 80,
    backgroundColor: '#FFE4E1',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bookEmojiSmall: {
    fontSize: 32,
  },
  bookInfo: {
    flex: 1,
    marginLeft: 12,
  },
  bookTitleSmall: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#FF69B4',
    marginBottom: 4,
  },
  bookAuthorSmall: {
    fontSize: 13,
    color: '#FFB6C1',
    marginBottom: 6,
  },
  genreTagSmall: {
    backgroundColor: '#FFB6C1',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  genreTextSmall: {
    color: '#FFF',
    fontSize: 11,
    fontWeight: '600',
  },
  availabilityContainer: {
    marginLeft: 8,
  },
  availableBadge: {
    backgroundColor: '#FFF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  availableText: {
    color: '#FF69B4',
    fontSize: 12,
    fontWeight: 'bold',
  },
  unavailableBadge: {
    backgroundColor: '#FFE4E1',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  unavailableText: {
    color: '#FF69B4',
    fontSize: 12,
    fontWeight: 'bold',
  },
});

export default Home;