import React, { useContext, useEffect, useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  SafeAreaView,
  TextInput,
  FlatList,
  Modal,
  ActivityIndicator
} from 'react-native';
import { AppContext } from './AppContext';
import { Ionicons, MaterialIcons, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';

export default function DocumentManagementScreen({ navigation }) {
  const { 
    user, 
    documentLibrary,
    fetchDocumentLibrary,
    loading 
  } = useContext(AppContext);
  
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDocument, setSelectedDocument] = useState(null);
  const [showDocumentModal, setShowDocumentModal] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [sortBy, setSortBy] = useState('date');
  const [showSortModal, setShowSortModal] = useState(false);

  // Fetch documents on component mount
  useEffect(() => {
    fetchDocumentLibrary();
  }, []);

  // Handle refresh
  const onRefresh = () => {
    setRefreshing(true);
    fetchDocumentLibrary();
    setRefreshing(false);
  };

  // Handle document selection
  const handleDocumentSelect = (document) => {
    setSelectedDocument(document);
    setShowDocumentModal(true);
  };

  // Filter documents based on search query and active category
  const getFilteredDocuments = () => {
    if (!documentLibrary) return [];
    
    let filtered = documentLibrary;
    
    // Filter by category
    if (activeCategory !== 'All') {
      filtered = filtered.filter(doc => doc.category === activeCategory);
    }
    
    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(doc => 
        doc.title.toLowerCase().includes(query) || 
        doc.category.toLowerCase().includes(query) || 
        doc.tags.some(tag => tag.toLowerCase().includes(query))
      );
    }
    
    // Sort documents
    switch (sortBy) {
      case 'date':
        return filtered.sort((a, b) => new Date(b.lastModified) - new Date(a.lastModified));
      case 'name':
        return filtered.sort((a, b) => a.title.localeCompare(b.title));
      case 'category':
        return filtered.sort((a, b) => a.category.localeCompare(b.category));
      default:
        return filtered;
    }
  };

  // Get unique categories from document library
  const getCategories = () => {
    if (!documentLibrary) return ['All'];
    
    const categories = ['All', ...new Set(documentLibrary.map(doc => doc.category))];
    return categories;
  };

  // Get icon for document type
  const getDocumentIcon = (fileType) => {
    switch (fileType) {
      case 'PDF':
        return <MaterialCommunityIcons name="file-pdf-box" size={24} color="#F44336" />;
      case 'DOCX':
        return <MaterialCommunityIcons name="file-word" size={24} color="#2196F3" />;
      case 'XLSX':
        return <MaterialCommunityIcons name="file-excel" size={24} color="#4CAF50" />;
      case 'PPTX':
        return <MaterialCommunityIcons name="file-powerpoint" size={24} color="#FF9800" />;
      case 'JPG':
      case 'PNG':
        return <MaterialCommunityIcons name="file-image" size={24} color="#9C27B0" />;
      default:
        return <MaterialCommunityIcons name="file-document-outline" size={24} color="#607D8B" />;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Document Library</Text>
          <Text style={styles.headerSubtitle}>Manage your documents</Text>
        </View>
        <TouchableOpacity style={styles.uploadButton}>
          <Ionicons name="add" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      <View style={styles.searchContainer}>
        <View style={styles.searchInputContainer}>
          <Ionicons name="search" size={20} color="#999" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search documents..."
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery ? (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={20} color="#999" />
            </TouchableOpacity>
          ) : null}
        </View>
        <TouchableOpacity 
          style={styles.sortButton}
          onPress={() => setShowSortModal(true)}
        >
          <MaterialIcons name="sort" size={24} color="#666" />
        </TouchableOpacity>
      </View>

      <View style={styles.categoriesContainer}>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesContent}
        >
          {getCategories().map((category) => (
            <TouchableOpacity
              key={category}
              style={[
                styles.categoryButton,
                activeCategory === category && styles.activeCategoryButton
              ]}
              onPress={() => setActiveCategory(category)}
            >
              <Text style={[
                styles.categoryButtonText,
                activeCategory === category && styles.activeCategoryButtonText
              ]}>
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#FF6600" />
          <Text style={styles.loadingText}>Loading documents...</Text>
        </View>
      ) : (
        <FlatList
          data={getFilteredDocuments()}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.documentListContent}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <MaterialCommunityIcons name="file-search-outline" size={60} color="#ccc" />
              <Text style={styles.emptyText}>No documents found</Text>
              <Text style={styles.emptySubtext}>
                {searchQuery ? 'Try a different search term' : 'Upload documents to get started'}
              </Text>
            </View>
          }
          renderItem={({ item }) => (
            <TouchableOpacity 
              style={styles.documentCard}
              onPress={() => handleDocumentSelect(item)}
            >
              <View style={styles.documentIconContainer}>
                {getDocumentIcon(item.fileType)}
              </View>
              <View style={styles.documentInfo}>
                <Text style={styles.documentTitle}>{item.title}</Text>
                <View style={styles.documentMeta}>
                  <Text style={styles.documentCategory}>{item.category}</Text>
                  <Text style={styles.documentDate}>
                    Modified: {new Date(item.lastModified).toLocaleDateString()}
                  </Text>
                </View>
                <View style={styles.tagsContainer}>
                  {item.tags.slice(0, 3).map((tag, index) => (
                    <View key={index} style={styles.tagBadge}>
                      <Text style={styles.tagText}>{tag}</Text>
                    </View>
                  ))}
                  {item.tags.length > 3 && (
                    <View style={styles.moreTagsBadge}>
                      <Text style={styles.moreTagsText}>+{item.tags.length - 3}</Text>
                    </View>
                  )}
                </View>
              </View>
              <View style={styles.documentActions}>
                <TouchableOpacity style={styles.documentActionButton}>
                  <MaterialIcons name="more-vert" size={20} color="#666" />
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          )}
        />
      )}

      {/* Document Detail Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={showDocumentModal}
        onRequestClose={() => setShowDocumentModal(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <TouchableOpacity 
                style={styles.closeButton}
                onPress={() => setShowDocumentModal(false)}
              >
                <Ionicons name="arrow-back" size={24} color="#666" />
              </TouchableOpacity>
              <Text style={styles.modalTitle}>Document Details</Text>
              <TouchableOpacity style={styles.moreButton}>
                <MaterialIcons name="more-vert" size={24} color="#666" />
              </TouchableOpacity>
            </View>

            {selectedDocument && (
              <ScrollView style={styles.modalBody}>
                <View style={styles.documentPreview}>
                  <View style={styles.documentPreviewIconContainer}>
                    {getDocumentIcon(selectedDocument.fileType)}
                  </View>
                  <Text style={styles.documentPreviewTitle}>{selectedDocument.title}</Text>
                  <Text style={styles.documentPreviewType}>{selectedDocument.fileType} File</Text>
                </View>

                <View style={styles.documentActions}>
                  <TouchableOpacity style={styles.documentActionItem}>
                    <View style={[styles.documentActionIcon, { backgroundColor: 'rgba(33, 150, 243, 0.1)' }]}>
                      <MaterialIcons name="download" size={20} color="#2196F3" />
                    </View>
                    <Text style={styles.documentActionText}>Download</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.documentActionItem}>
                    <View style={[styles.documentActionIcon, { backgroundColor: 'rgba(76, 175, 80, 0.1)' }]}>
                      <MaterialIcons name="share" size={20} color="#4CAF50" />
                    </View>
                    <Text style={styles.documentActionText}>Share</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.documentActionItem}>
                    <View style={[styles.documentActionIcon, { backgroundColor: 'rgba(255, 152, 0, 0.1)' }]}>
                      <MaterialIcons name="edit" size={20} color="#FF9800" />
                    </View>
                    <Text style={styles.documentActionText}>Edit</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.documentActionItem}>
                    <View style={[styles.documentActionIcon, { backgroundColor: 'rgba(244, 67, 54, 0.1)' }]}>
                      <MaterialIcons name="delete" size={20} color="#F44336" />
                    </View>
                    <Text style={styles.documentActionText}>Delete</Text>
                  </TouchableOpacity>
                </View>

                <View style={styles.detailSection}>
                  <Text style={styles.detailSectionTitle}>Document Information</Text>
                  <View style={styles.detailItem}>
                    <Text style={styles.detailLabel}>Category</Text>
                    <Text style={styles.detailValue}>{selectedDocument.category}</Text>
                  </View>
                  <View style={styles.detailItem}>
                    <Text style={styles.detailLabel}>Size</Text>
                    <Text style={styles.detailValue}>{selectedDocument.size}</Text>
                  </View>
                  <View style={styles.detailItem}>
                    <Text style={styles.detailLabel}>Upload Date</Text>
                    <Text style={styles.detailValue}>{selectedDocument.uploadDate}</Text>
                  </View>
                  <View style={styles.detailItem}>
                    <Text style={styles.detailLabel}>Last Modified</Text>
                    <Text style={styles.detailValue}>{selectedDocument.lastModified}</Text>
                  </View>
                  <View style={styles.detailItem}>
                    <Text style={styles.detailLabel}>Author</Text>
                    <Text style={styles.detailValue}>{selectedDocument.author}</Text>
                  </View>
                  <View style={styles.detailItem}>
                    <Text style={styles.detailLabel}>Version</Text>
                    <Text style={styles.detailValue}>{selectedDocument.version}</Text>
                  </View>
                  <View style={styles.detailItem}>
                    <Text style={styles.detailLabel}>Access Level</Text>
                    <Text style={styles.detailValue}>{selectedDocument.accessLevel}</Text>
                  </View>
                </View>

                <View style={styles.detailSection}>
                  <Text style={styles.detailSectionTitle}>Description</Text>
                  <Text style={styles.descriptionText}>{selectedDocument.description}</Text>
                </View>

                <View style={styles.detailSection}>
                  <Text style={styles.detailSectionTitle}>Tags</Text>
                  <View style={styles.tagsDetailContainer}>
                    {selectedDocument.tags.map((tag, index) => (
                      <View key={index} style={styles.tagDetailBadge}>
                        <Text style={styles.tagDetailText}>{tag}</Text>
                      </View>
                    ))}
                  </View>
                </View>

                <View style={styles.detailSection}>
                  <Text style={styles.detailSectionTitle}>Version History</Text>
                  <View style={styles.versionItem}>
                    <View style={styles.versionHeader}>
                      <Text style={styles.versionNumber}>v{selectedDocument.version}</Text>
                      <Text style={styles.versionDate}>{selectedDocument.lastModified}</Text>
                    </View>
                    <Text style={styles.versionAuthor}>Modified by: {selectedDocument.author}</Text>
                    <Text style={styles.versionNotes}>Current version</Text>
                  </View>
                  <View style={styles.versionItem}>
                    <View style={styles.versionHeader}>
                      <Text style={styles.versionNumber}>v{parseFloat(selectedDocument.version) - 0.1}</Text>
                      <Text style={styles.versionDate}>
                        {new Date(new Date(selectedDocument.lastModified).getTime() - 7 * 24 * 60 * 60 * 1000).toLocaleDateString()}
                      </Text>
                    </View>
                    <Text style={styles.versionAuthor}>Modified by: {selectedDocument.author}</Text>
                    <Text style={styles.versionNotes}>Minor updates</Text>
                  </View>
                </View>
              </ScrollView>
            )}
          </View>
        </View>
      </Modal>

      {/* Sort Modal */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={showSortModal}
        onRequestClose={() => setShowSortModal(false)}
      >
        <TouchableOpacity 
          style={styles.sortModalOverlay}
          activeOpacity={1}
          onPress={() => setShowSortModal(false)}
        >
          <View style={styles.sortModalContent}>
            <Text style={styles.sortModalTitle}>Sort By</Text>
            <TouchableOpacity 
              style={styles.sortOption}
              onPress={() => {
                setSortBy('date');
                setShowSortModal(false);
              }}
            >
              <Text style={[styles.sortOptionText, sortBy === 'date' && styles.activeSortOptionText]}>
                Date Modified
              </Text>
              {sortBy === 'date' && (
                <MaterialIcons name="check" size={20} color="#FF6600" />
              )}
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.sortOption}
              onPress={() => {
                setSortBy('name');
                setShowSortModal(false);
              }}
            >
              <Text style={[styles.sortOptionText, sortBy === 'name' && styles.activeSortOptionText]}>
                Name
              </Text>
              {sortBy === 'name' && (
                <MaterialIcons name="check" size={20} color="#FF6600" />
              )}
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.sortOption}
              onPress={() => {
                setSortBy('category');
                setShowSortModal(false);
              }}
            >
              <Text style={[styles.sortOptionText, sortBy === 'category' && styles.activeSortOptionText]}>
                Category
              </Text>
              {sortBy === 'category' && (
                <MaterialIcons name="check" size={20} color="#FF6600" />
              )}
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>

      {/* FAB */}
      <View style={styles.fabContainer}>
        <TouchableOpacity style={styles.fab}>
          <Ionicons name="add" size={24} color="#fff" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f7',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 15,
    backgroundColor: '#FF6600',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#fff',
    opacity: 0.8,
  },
  uploadButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: '#fff',
  },
  searchInputContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    paddingHorizontal: 10,
    marginRight: 10,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    height: 40,
    fontSize: 16,
  },
  sortButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoriesContainer: {
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  categoriesContent: {
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  categoryButton: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
    backgroundColor: '#f0f0f0',
  },
  activeCategoryButton: {
    backgroundColor: 'rgba(255, 102, 0, 0.1)',
  },
  categoryButtonText: {
    fontSize: 14,
    color: '#666',
  },
  activeCategoryButtonText: {
    color: '#FF6600',
    fontWeight: '600',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#666',
  },
  documentListContent: {
    padding: 15,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#666',
    marginTop: 15,
    marginBottom: 5,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
  },
  documentCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  documentIconContainer: {
    marginRight: 15,
    justifyContent: 'center',
  },
  documentInfo: {
    flex: 1,
  },
  documentTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  documentMeta: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  documentCategory: {
    fontSize: 14,
    color: '#FF6600',
    marginRight: 10,
  },
  documentDate: {
    fontSize: 14,
    color: '#666',
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  tagBadge: {
    backgroundColor: 'rgba(255, 102, 0, 0.1)',
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginRight: 5,
    marginBottom: 5,
  },
  tagText: {
    fontSize: 12,
    color: '#FF6600',
  },
  moreTagsBadge: {
    backgroundColor: '#f0f0f0',
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginBottom: 5,
  },
  moreTagsText: {
    fontSize: 12,
    color: '#666',
  },
  documentActions: {
    justifyContent: 'center',
  },
  documentActionButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    height: '90%',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  closeButton: {
    padding: 5,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  moreButton: {
    padding: 5,
  },
  modalBody: {
    flex: 1,
    padding: 20,
  },
  documentPreview: {
    alignItems: 'center',
    marginBottom: 20,
  },
  documentPreviewIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 10,
    backgroundColor: '#f9f9f9',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  documentPreviewTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 5,
  },
  documentPreviewType: {
    fontSize: 14,
    color: '#666',
  },
  documentActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  documentActionItem: {
    alignItems: 'center',
  },
  documentActionIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 5,
  },
  documentActionText: {
    fontSize: 12,
    color: '#666',
  },
  detailSection: {
    marginBottom: 20,
  },
  detailSectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  detailItem: {
    flexDirection: 'row',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  detailLabel: {
    width: 120,
    fontSize: 14,
    color: '#666',
  },
  detailValue: {
    flex: 1,
    fontSize: 14,
    color: '#333',
  },
  descriptionText: {
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
  },
  tagsDetailContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  tagDetailBadge: {
    backgroundColor: 'rgba(255, 102, 0, 0.1)',
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginRight: 8,
    marginBottom: 8,
  },
  tagDetailText: {
    fontSize: 14,
    color: '#FF6600',
  },
  versionItem: {
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
  },
  versionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  versionNumber: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  versionDate: {
    fontSize: 14,
    color: '#666',
  },
  versionAuthor: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  versionNotes: {
    fontSize: 14,
    color: '#333',
  },
  sortModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
  },
  sortModalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderBottomLeftRadius: 20,
    padding: 20,
    width: '60%',
    marginRight: 20,
    marginBottom: 80,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  sortModalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  sortOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  sortOptionText: {
    fontSize: 16,
    color: '#333',
  },
  activeSortOptionText: {
    color: '#FF6600',
    fontWeight: '600',
  },
  fabContainer: {
    position: 'absolute',
    right: 20,
    bottom: 20,
  },
  fab: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#FF6600',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
});
