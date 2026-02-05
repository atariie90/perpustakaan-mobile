import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView, } from 'react-native';

const History = () => {
const [activeTab, setActiveTab] = useState('dipinjam'); 
const activeBorrows = [
{
    id: 1,
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    borrowDate: '2026-01-20',
    dueDate: '2026-02-10',
    daysLeft: 5,
    totalDays: 21,
},
{
    id: 2,
    title: 'Pride and Prejudice',
    author: 'Jane Austen',
    borrowDate: '2026-01-25',
    dueDate: '2026-02-15',
    daysLeft: 10,
    totalDays: 21,
},
{
    id: 3,
    title: '1984',
    author: 'George Orwell',
    borrowDate: '2026-02-01',
    dueDate: '2026-02-08',
    daysLeft: 3,
    totalDays: 7,
},
];

const completedBorrows = [
{
    id: 4,
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    borrowDate: '2025-12-15',
    returnDate: '2026-01-05',
    duration: 21,
    status: 'Tepat Waktu',
},
{
    id: 5,
    title: 'The Hobbit',
    author: 'J.R.R. Tolkien',
    borrowDate: '2025-12-01',
    returnDate: '2025-12-20',
    duration: 19,
    status: 'Tepat Waktu',
},
{
    id: 6,
    title: 'Harry Potter',
    author: 'J.K. Rowling',
    borrowDate: '2025-11-10',
    returnDate: '2025-12-05',
    duration: 25,
    status: 'Terlambat 4 Hari',
},
{
    id: 7,
    title: 'Sapiens',
    author: 'Yuval Noah Harari',
    borrowDate: '2025-10-20',
    returnDate: '2025-11-03',
    duration: 14,
    status: 'Tepat Waktu',
},
];

const calculateProgress = (daysLeft: number, totalDays: number) => {
    return ((totalDays - daysLeft) / totalDays) * 100;
};

const getProgressColor = (daysLeft: number) => {
    if (daysLeft <= 3) return '#FF6B6B';
    if (daysLeft <= 7) return '#FFB347';
    return '#4CAF50';
};

const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agt', 'Sep', 'Okt', 'Nov', 'Des'];
    return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
};

return (
    <SafeAreaView style={styles.container}>
    <View style={styles.header}>
        <Text style={styles.headerTitle}>Riwayat Peminjaman</Text>
    </View>

    <View style={styles.tabContainer}>
    <TouchableOpacity
        style={[styles.tab, activeTab === 'dipinjam' && styles.tabActive]}
        onPress={() => setActiveTab('dipinjam')}>
        <Text style={[styles.tabText, activeTab === 'dipinjam' && styles.tabTextActive]}>
        Sedang Dipinjam ({activeBorrows.length})
        </Text>
    </TouchableOpacity>
    <TouchableOpacity
        style={[styles.tab, activeTab === 'selesai' && styles.tabActive]}
        onPress={() => setActiveTab('selesai')}>
        <Text style={[styles.tabText, activeTab === 'selesai' && styles.tabTextActive]}>
        Selesai ({completedBorrows.length})
        </Text>
    </TouchableOpacity>
    </View>

    <ScrollView showsVerticalScrollIndicator={false} style={styles.content}>
    {activeTab === 'dipinjam' ? (
        <>
        {activeBorrows.map((book) => (
            <View key={book.id} style={styles.activeCard}>
            <View style={styles.cardHeader}>
                <View style={styles.bookCoverSmall}>
                <Text style={styles.bookEmoji}>📕</Text>
                </View>
                <View style={styles.bookInfo}>
                <Text style={styles.bookTitle} numberOfLines={2}>
                    {book.title}
                </Text>
                <Text style={styles.bookAuthor}>{book.author}</Text>
                </View>
            </View>

            <View style={styles.dateContainer}>
                <View style={styles.dateItem}>
                <Text style={styles.dateLabel}>📅 Dipinjam</Text>
                <Text style={styles.dateValue}>{formatDate(book.borrowDate)}</Text>
                </View>
                <View style={styles.dateDivider} />
                <View style={styles.dateItem}>
                <Text style={styles.dateLabel}>⏰ Jatuh Tempo</Text>
                <Text style={styles.dateValue}>{formatDate(book.dueDate)}</Text>
                </View>
            </View>

            <View style={styles.progressContainer}>
                <View style={styles.progressHeader}>
                <Text style={styles.progressLabel}>Sisa Waktu</Text>
                <View
                    style={[
                    styles.daysLeftBadge,
                    { backgroundColor: getProgressColor(book.daysLeft) },
                    ]}>
                    <Text style={styles.daysLeftText}>
                    {book.daysLeft} hari lagi
                    </Text>
                </View>
                </View>
                <View style={styles.progressBarBackground}>
                <View
                    style={[
                    styles.progressBarFill,
                    {
                        width: `${calculateProgress(book.daysLeft, book.totalDays)}%`,
                        backgroundColor: getProgressColor(book.daysLeft),
                    },
                    ]}
                />
                </View>
                <Text style={styles.progressText}>
                {book.totalDays - book.daysLeft} dari {book.totalDays} hari
                </Text>
            </View>

            <TouchableOpacity style={styles.extendButton}>
                <Text style={styles.extendButtonText}>🔄 Perpanjang Pinjaman</Text>
            </TouchableOpacity>
            </View>
        ))}

        {activeBorrows.length === 0 && (
            <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>📚</Text>
            <Text style={styles.emptyText}>Tidak ada buku yang sedang dipinjam</Text>
            </View>
        )}
        </>
    ) : (
        <>
        {completedBorrows.map((book) => (
            <View key={book.id} style={styles.completedCard}>
            <View style={styles.cardHeader}>
                <View style={styles.bookCoverSmall}>
                <Text style={styles.bookEmoji}>📗</Text>
                </View>
                <View style={styles.bookInfo}>
                <Text style={styles.bookTitle} numberOfLines={2}>
                    {book.title}
                </Text>
                <Text style={styles.bookAuthor}>{book.author}</Text>
                </View>
                <View
                style={[
                    styles.statusBadge,
                    book.status === 'Tepat Waktu'
                    ? styles.statusSuccess
                    : styles.statusLate,
                ]}>
                <Text
                    style={[
                    styles.statusText,
                    book.status === 'Tepat Waktu'
                        ? styles.statusSuccessText
                        : styles.statusLateText,
                    ]}>
                    {book.status === 'Tepat Waktu' ? '✓' : '✗'} {book.status}
                </Text>
                </View>
            </View>

            <View style={styles.dateContainer}>
                <View style={styles.dateItem}>
                <Text style={styles.dateLabel}>📅 Dipinjam</Text>
                <Text style={styles.dateValue}>{formatDate(book.borrowDate)}</Text>
                </View>
                <View style={styles.dateDivider} />
                <View style={styles.dateItem}>
                <Text style={styles.dateLabel}>✅ Dikembalikan</Text>
                <Text style={styles.dateValue}>{formatDate(book.returnDate)}</Text>
                </View>
            </View>

            <View style={styles.durationContainer}>
                <Text style={styles.durationText}>
                Durasi: {book.duration} hari
                </Text>
            </View>
            </View>
        ))}

        {completedBorrows.length === 0 && (
            <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>📖</Text>
            <Text style={styles.emptyText}>Belum ada riwayat peminjaman</Text>
            </View>
        )}
        </>
    )}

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
  tabContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingTop: 16,
    gap: 12,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: '#FFF0F5',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FFE4E1',
  },
  tabActive: {
    backgroundColor: '#FFB6C1',
    borderColor: '#FFB6C1',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FF69B4',
  },
  tabTextActive: {
    color: '#FFF',
  },
  content: {
    flex: 1,
    paddingTop: 16,
  },
  activeCard: {
    backgroundColor: '#FFF0F5',
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#FFE4E1',
  },
  completedCard: {
    backgroundColor: '#F8F9FA',
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E9ECEF',
  },
  cardHeader: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  bookCoverSmall: {
    width: 60,
    height: 80,
    backgroundColor: '#FFE4E1',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bookEmoji: {
    fontSize: 32,
  },
  bookInfo: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center',
  },
  bookTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FF69B4',
    marginBottom: 4,
  },
  bookAuthor: {
    fontSize: 13,
    color: '#FFB6C1',
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    alignSelf: 'flex-start',
    marginLeft: 8,
  },
  statusSuccess: {
    backgroundColor: '#E8F5E9',
  },
  statusLate: {
    backgroundColor: '#FFEBEE',
  },
  statusText: {
    fontSize: 11,
    fontWeight: 'bold',
  },
  statusSuccessText: {
    color: '#4CAF50',
  },
  statusLateText: {
    color: '#F44336',
  },
  dateContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
  },
  dateItem: {
    flex: 1,
  },
  dateDivider: {
    width: 1,
    backgroundColor: '#FFE4E1',
    marginHorizontal: 12,
  },
  dateLabel: {
    fontSize: 11,
    color: '#FFB6C1',
    marginBottom: 4,
  },
  dateValue: {
    fontSize: 13,
    fontWeight: '600',
    color: '#FF69B4',
  },
  progressContainer: {
    marginBottom: 16,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  progressLabel: {
    fontSize: 13,
    color: '#FF69B4',
    fontWeight: '600',
  },
  daysLeftBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  daysLeftText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#FFF',
  },
  progressBarBackground: {
    height: 8,
    backgroundColor: '#FFE4E1',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 6,
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 11,
    color: '#FFB6C1',
    textAlign: 'right',
  },
  extendButton: {
    backgroundColor: '#FFF',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FFB6C1',
  },
  extendButtonText: {
    color: '#FF69B4',
    fontSize: 14,
    fontWeight: 'bold',
  },
  durationContainer: {
    backgroundColor: '#FFF',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  durationText: {
    fontSize: 12,
    color: '#666',
    fontWeight: '600',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyEmoji: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 16,
    color: '#FFB6C1',
  },
});

export default History;