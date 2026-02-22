import React, { useState, useContext, useEffect } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  ScrollView, 
  TouchableOpacity, 
  Image, 
  TextInput,
  FlatList,
  Dimensions, 
  SafeAreaView, 
  Platform,
  Modal,
  Alert
} from 'react-native';
import { AppContext } from './AppContext';
import { Ionicons, MaterialIcons, FontAwesome5, MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export default function TeamCollaborationScreen() {
  const { 
    user, 
    teamMembers, 
    fetchTeamMembers, 
    chatMessages, 
    fetchChatMessages, 
    sendChatMessage 
  } = useContext(AppContext);
  
  const navigation = useNavigation();
  
  const [activeTab, setActiveTab] = useState('team');
  const [messageText, setMessageText] = useState('');
  const [selectedMember, setSelectedMember] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showMemberDetails, setShowMemberDetails] = useState(false);
  
  // Fetch data on component mount
  useEffect(() => {
    fetchTeamMembers();
    fetchChatMessages();
  }, []);
  
  // Helper function to safely get performance metrics
  const getPerformanceMetric = (member, metricName, defaultValue = 0) => {
    if (!member || !member.performance) return defaultValue;
    return member.performance[metricName] !== undefined ? member.performance[metricName] : defaultValue;
  };
  
  // Get score color
  const getScoreColor = (score) => {
    if (!score && score !== 0) return '#ccc'; // Default color for undefined/null
    if (score >= 90) return '#4CAF50';
    if (score >= 75) return '#FF9800';
    return '#F44336';
  };
  
  // Get status color
  const getStatusColor = (status) => {
    if (!status) return '#ccc';
    switch (status) {
      case 'Available':
        return '#4CAF50';
      case 'On Assignment':
        return '#FF9800';
      case 'In Meeting':
        return '#2196F3';
      default:
        return '#9E9E9E';
    }
  };
  
  // Handle send message
  const handleSendMessage = () => {
    if (messageText.trim() === '') return;
    
    sendChatMessage(messageText);
    setMessageText('');
  };
  
  // Handle member selection
  const handleMemberSelect = (member) => {
    setSelectedMember(member);
    setShowMemberDetails(true);
  };
  
  // Filter team members based on search
  const filteredTeamMembers = () => {
    if (!Array.isArray(teamMembers)) return [];
    
    if (!searchQuery) return teamMembers;
    
    return teamMembers.filter(member => 
      member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.department.toLowerCase().includes(searchQuery.toLowerCase())
    );
  };
  
  // Render team content
  const renderTeamContent = () => {
    return (
      <ScrollView style={styles.tabContent} contentContainerStyle={styles.tabContentContainer}>
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color="#666" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search team members..."
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
        
        <View style={styles.teamDirectory}>
          <Text style={styles.sectionTitle}>Team Directory</Text>
          
          {filteredTeamMembers().length > 0 ? (
            filteredTeamMembers().map((member, index) => (
              <TouchableOpacity 
                key={index} 
                style={styles.teamMemberCard}
                onPress={() => handleMemberSelect(member)}
              >
                <View style={styles.teamMemberHeader}>
                  <View style={styles.teamMemberInfo}>
                    <Image 
                      source={{ uri: member.avatar || 'https://via.placeholder.com/40' }} 
                      style={styles.teamMemberAvatar} 
                    />
                    <View>
                      <Text style={styles.teamMemberName}>{member.name || 'Unknown'}</Text>
                      <Text style={styles.teamMemberRole}>{member.role || 'No role'}</Text>
                    </View>
                  </View>
                  <View style={[
                    styles.statusBadge,
                    { backgroundColor: getStatusColor(member.status) + '20' }
                  ]}>
                    <Text style={[
                      styles.statusText,
                      { color: getStatusColor(member.status) }
                    ]}>{member.status || 'Unknown'}</Text>
                  </View>
                </View>
                
                <View style={styles.teamMemberDetails}>
                  <View style={styles.teamMemberDetail}>
                    <Ionicons name="location" size={16} color="#666" />
                    <Text style={styles.teamMemberDetailText}>
                      {member.location || 'Location unknown'}
                    </Text>
                  </View>
                  <View style={styles.teamMemberDetail}>
                    <Ionicons name="mail" size={16} color="#666" />
                    <Text style={styles.teamMemberDetailText}>
                      {member.email || 'No email'}
                    </Text>
                  </View>
                </View>
                
                <View style={styles.performanceMetrics}>
                  <Text style={styles.performanceTitle}>Performance Metrics</Text>
                  <View style={styles.metricsGrid}>
                    {member.department === 'Operations' && (
                      <>
                        <View style={styles.metricItem}>
                          <Text style={styles.metricLabel}>Delivery Accuracy</Text>
                          <View style={[
                            styles.metricValue,
                            { backgroundColor: getScoreColor(getPerformanceMetric(member, 'deliveryAccuracy')) + '20' }
                          ]}>
                            <Text style={[
                              styles.metricValueText,
                              { color: getScoreColor(getPerformanceMetric(member, 'deliveryAccuracy')) }
                            ]}>{getPerformanceMetric(member, 'deliveryAccuracy')}%</Text>
                          </View>
                        </View>
                        <View style={styles.metricItem}>
                          <Text style={styles.metricLabel}>Response Time</Text>
                          <View style={[
                            styles.metricValue,
                            { backgroundColor: getScoreColor(getPerformanceMetric(member, 'responseTime')) + '20' }
                          ]}>
                            <Text style={[
                              styles.metricValueText,
                              { color: getScoreColor(getPerformanceMetric(member, 'responseTime')) }
                            ]}>{getPerformanceMetric(member, 'responseTime')}%</Text>
                          </View>
                        </View>
                        <View style={styles.metricItem}>
                          <Text style={styles.metricLabel}>Customer Satisfaction</Text>
                          <View style={[
                            styles.metricValue,
                            { backgroundColor: getScoreColor(getPerformanceMetric(member, 'customerSatisfaction')) + '20' }
                          ]}>
                            <Text style={[
                              styles.metricValueText,
                              { color: getScoreColor(getPerformanceMetric(member, 'customerSatisfaction')) }
                            ]}>{getPerformanceMetric(member, 'customerSatisfaction')}%</Text>
                          </View>
                        </View>
                        <View style={styles.metricItem}>
                          <Text style={styles.metricLabel}>Route Optimization</Text>
                          <View style={[
                            styles.metricValue,
                            { backgroundColor: getScoreColor(getPerformanceMetric(member, 'routeOptimization')) + '20' }
                          ]}>
                            <Text style={[
                              styles.metricValueText,
                              { color: getScoreColor(getPerformanceMetric(member, 'routeOptimization')) }
                            ]}>{getPerformanceMetric(member, 'routeOptimization')}%</Text>
                          </View>
                        </View>
                      </>
                    )}
                    
                    {member.department === 'Maintenance' && (
                      <>
                        <View style={styles.metricItem}>
                          <Text style={styles.metricLabel}>Maintenance Quality</Text>
                          <View style={[
                            styles.metricValue,
                            { backgroundColor: getScoreColor(getPerformanceMetric(member, 'maintenanceQuality')) + '20' }
                          ]}>
                            <Text style={[
                              styles.metricValueText,
                              { color: getScoreColor(getPerformanceMetric(member, 'maintenanceQuality')) }
                            ]}>{getPerformanceMetric(member, 'maintenanceQuality')}%</Text>
                          </View>
                        </View>
                        <View style={styles.metricItem}>
                          <Text style={styles.metricLabel}>Response Time</Text>
                          <View style={[
                            styles.metricValue,
                            { backgroundColor: getScoreColor(getPerformanceMetric(member, 'responseTime')) + '20' }
                          ]}>
                            <Text style={[
                              styles.metricValueText,
                              { color: getScoreColor(getPerformanceMetric(member, 'responseTime')) }
                            ]}>{getPerformanceMetric(member, 'responseTime')}%</Text>
                          </View>
                        </View>
                        <View style={styles.metricItem}>
                          <Text style={styles.metricLabel}>Equipment Uptime</Text>
                          <View style={[
                            styles.metricValue,
                            { backgroundColor: getScoreColor(getPerformanceMetric(member, 'equipmentUptime')) + '20' }
                          ]}>
                            <Text style={[
                              styles.metricValueText,
                              { color: getScoreColor(getPerformanceMetric(member, 'equipmentUptime')) }
                            ]}>{getPerformanceMetric(member, 'equipmentUptime')}%</Text>
                          </View>
                        </View>
                        <View style={styles.metricItem}>
                          <Text style={styles.metricLabel}>Safety Compliance</Text>
                          <View style={[
                            styles.metricValue,
                            { backgroundColor: getScoreColor(getPerformanceMetric(member, 'safetyCompliance')) + '20' }
                          ]}>
                            <Text style={[
                              styles.metricValueText,
                              { color: getScoreColor(getPerformanceMetric(member, 'safetyCompliance')) }
                            ]}>{getPerformanceMetric(member, 'safetyCompliance')}%</Text>
                          </View>
                        </View>
                      </>
                    )}
                    
                    {member.department === 'Customer Service' && (
                      <>
                        <View style={styles.metricItem}>
                          <Text style={styles.metricLabel}>Customer Satisfaction</Text>
                          <View style={[
                            styles.metricValue,
                            { backgroundColor: getScoreColor(getPerformanceMetric(member, 'customerSatisfaction')) + '20' }
                          ]}>
                            <Text style={[
                              styles.metricValueText,
                              { color: getScoreColor(getPerformanceMetric(member, 'customerSatisfaction')) }
                            ]}>{getPerformanceMetric(member, 'customerSatisfaction')}%</Text>
                          </View>
                        </View>
                        <View style={styles.metricItem}>
                          <Text style={styles.metricLabel}>Response Time</Text>
                          <View style={[
                            styles.metricValue,
                            { backgroundColor: getScoreColor(getPerformanceMetric(member, 'responseTime')) + '20' }
                          ]}>
                            <Text style={[
                              styles.metricValueText,
                              { color: getScoreColor(getPerformanceMetric(member, 'responseTime')) }
                            ]}>{getPerformanceMetric(member, 'responseTime')}%</Text>
                          </View>
                        </View>
                        <View style={styles.metricItem}>
                          <Text style={styles.metricLabel}>Issue Resolution</Text>
                          <View style={[
                            styles.metricValue,
                            { backgroundColor: getScoreColor(getPerformanceMetric(member, 'issueResolution')) + '20' }
                          ]}>
                            <Text style={[
                              styles.metricValueText,
                              { color: getScoreColor(getPerformanceMetric(member, 'issueResolution')) }
                            ]}>{getPerformanceMetric(member, 'issueResolution')}%</Text>
                          </View>
                        </View>
                        <View style={styles.metricItem}>
                          <Text style={styles.metricLabel}>Communication</Text>
                          <View style={[
                            styles.metricValue,
                            { backgroundColor: getScoreColor(getPerformanceMetric(member, 'communicationQuality')) + '20' }
                          ]}>
                            <Text style={[
                              styles.metricValueText,
                              { color: getScoreColor(getPerformanceMetric(member, 'communicationQuality')) }
                            ]}>{getPerformanceMetric(member, 'communicationQuality')}%</Text>
                          </View>
                        </View>
                      </>
                    )}
                    
                    {member.department === 'Analytics' && (
                      <>
                        <View style={styles.metricItem}>
                          <Text style={styles.metricLabel}>Report Accuracy</Text>
                          <View style={[
                            styles.metricValue,
                            { backgroundColor: getScoreColor(getPerformanceMetric(member, 'reportAccuracy')) + '20' }
                          ]}>
                            <Text style={[
                              styles.metricValueText,
                              { color: getScoreColor(getPerformanceMetric(member, 'reportAccuracy')) }
                            ]}>{getPerformanceMetric(member, 'reportAccuracy')}%</Text>
                          </View>
                        </View>
                        <View style={styles.metricItem}>
                          <Text style={styles.metricLabel}>Data Quality</Text>
                          <View style={[
                            styles.metricValue,
                            { backgroundColor: getScoreColor(getPerformanceMetric(member, 'dataQuality')) + '20' }
                          ]}>
                            <Text style={[
                              styles.metricValueText,
                              { color: getScoreColor(getPerformanceMetric(member, 'dataQuality')) }
                            ]}>{getPerformanceMetric(member, 'dataQuality')}%</Text>
                          </View>
                        </View>
                        <View style={styles.metricItem}>
                          <Text style={styles.metricLabel}>Insight Value</Text>
                          <View style={[
                            styles.metricValue,
                            { backgroundColor: getScoreColor(getPerformanceMetric(member, 'insightValue')) + '20' }
                          ]}>
                            <Text style={[
                              styles.metricValueText,
                              { color: getScoreColor(getPerformanceMetric(member, 'insightValue')) }
                            ]}>{getPerformanceMetric(member, 'insightValue')}%</Text>
                          </View>
                        </View>
                        <View style={styles.metricItem}>
                          <Text style={styles.metricLabel}>Innovation</Text>
                          <View style={[
                            styles.metricValue,
                            { backgroundColor: getScoreColor(getPerformanceMetric(member, 'innovationScore')) + '20' }
                          ]}>
                            <Text style={[
                              styles.metricValueText,
                              { color: getScoreColor(getPerformanceMetric(member, 'innovationScore')) }
                            ]}>{getPerformanceMetric(member, 'innovationScore')}%</Text>
                          </View>
                        </View>
                      </>
                    )}
                  </View>
                </View>
                
                {Array.isArray(member.assignedContainers) && member.assignedContainers.length > 0 && (
                  <View style={styles.assignedContainers}>
                    <Text style={styles.assignedContainersTitle}>Assigned Containers</Text>
                    <View style={styles.containersList}>
                      {member.assignedContainers.map((containerId, idx) => (
                        <View key={idx} style={styles.containerBadge}>
                          <Text style={styles.containerBadgeText}>{containerId}</Text>
                        </View>
                      ))}
                    </View>
                  </View>
                )}
                
                <View style={styles.teamMemberActions}>
                  <TouchableOpacity style={styles.teamMemberAction}>
                    <Ionicons name="call" size={20} color="#4CAF50" />
                    <Text style={styles.teamMemberActionText}>Call</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.teamMemberAction}>
                    <Ionicons name="mail" size={20} color="#2196F3" />
                    <Text style={styles.teamMemberActionText}>Email</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.teamMemberAction}>
                    <Ionicons name="chatbubble" size={20} color="#FF9800" />
                    <Text style={styles.teamMemberActionText}>Message</Text>
                  </TouchableOpacity>
                </View>
              </TouchableOpacity>
            ))
          ) : (
            <View style={styles.emptyState}>
              <Ionicons name="people" size={48} color="#ccc" />
              <Text style={styles.emptyStateText}>
                {searchQuery ? 'No team members match your search' : 'No team members available'}
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
    );
  };
  
  // Render chat content
  const renderChatContent = () => {
    return (
      <View style={styles.tabContent}>
        <View style={styles.chatContainer}>
          <ScrollView style={styles.chatMessages} contentContainerStyle={styles.chatMessagesContainer}>
            {Array.isArray(chatMessages) && chatMessages.length > 0 ? (
              chatMessages.map((message, index) => (
                <View 
                  key={index} 
                  style={[
                    styles.chatMessage,
                    message.sender === user?.id ? styles.outgoingMessage : styles.incomingMessage
                  ]}
                >
                  {message.sender !== user?.id && (
                    <Image 
                      source={{ uri: message.senderAvatar || 'https://via.placeholder.com/40' }} 
                      style={styles.chatAvatar} 
                    />
                  )}
                  <View style={[
                    styles.chatBubble,
                    message.sender === user?.id ? styles.outgoingBubble : styles.incomingBubble
                  ]}>
                    {message.sender !== user?.id && (
                      <Text style={styles.chatSender}>{message.senderName}</Text>
                    )}
                    <Text style={styles.chatContent}>{message.content}</Text>
                    <Text style={styles.chatTimestamp}>
                      {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </Text>
                  </View>
                </View>
              ))
            ) : (
              <View style={styles.emptyState}>
                <Ionicons name="chatbubbles" size={48} color="#ccc" />
                <Text style={styles.emptyStateText}>No messages yet</Text>
                <Text style={styles.emptyStateSubtext}>Start the conversation!</Text>
              </View>
            )}
          </ScrollView>
          
          <View style={styles.chatInput}>
            <TextInput
              style={styles.chatInputField}
              placeholder="Type a message..."
              value={messageText}
              onChangeText={setMessageText}
              multiline
            />
            <TouchableOpacity 
              style={[
                styles.chatSendButton,
                messageText.trim() === '' && styles.chatSendButtonDisabled
              ]}
              onPress={handleSendMessage}
              disabled={messageText.trim() === ''}
            >
              <Ionicons name="send" size={20} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  };
  
  // Member details modal
  const renderMemberDetailsModal = () => {
    if (!selectedMember) return null;
    
    return (
      <Modal
        visible={showMemberDetails}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowMemberDetails(false)}
      >
        <SafeAreaView style={{flex: 1}}>
          <View style={styles.modalContainer}>
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>{selectedMember.name}</Text>
                <TouchableOpacity 
                  style={styles.modalCloseButton}
                  onPress={() => setShowMemberDetails(false)}
                >
                  <Ionicons name="close" size={24} color="#666" />
                </TouchableOpacity>
              </View>
              
              <ScrollView style={styles.modalBody}>
                <View style={styles.memberProfileHeader}>
                  <Image 
                    source={{ uri: selectedMember.avatar || 'https://via.placeholder.com/100' }} 
                    style={styles.memberProfileAvatar} 
                  />
                  <View style={styles.memberProfileInfo}>
                    <Text style={styles.memberProfileName}>{selectedMember.name}</Text>
                    <Text style={styles.memberProfileRole}>{selectedMember.role}</Text>
                    <View style={[
                      styles.memberProfileStatus,
                      { backgroundColor: getStatusColor(selectedMember.status) + '20' }
                    ]}>
                      <Text style={[
                        styles.memberProfileStatusText,
                        { color: getStatusColor(selectedMember.status) }
                      ]}>{selectedMember.status}</Text>
                    </View>
                  </View>
                </View>
                
                <View style={styles.memberProfileSection}>
                  <Text style={styles.memberProfileSectionTitle}>Contact Information</Text>
                  <View style={styles.memberProfileDetail}>
                    <Ionicons name="mail" size={20} color="#666" />
                    <Text style={styles.memberProfileDetailText}>{selectedMember.email}</Text>
                  </View>
                  <View style={styles.memberProfileDetail}>
                    <Ionicons name="call" size={20} color="#666" />
                    <Text style={styles.memberProfileDetailText}>{selectedMember.phone}</Text>
                  </View>
                  <View style={styles.memberProfileDetail}>
                    <Ionicons name="location" size={20} color="#666" />
                    <Text style={styles.memberProfileDetailText}>{selectedMember.location}</Text>
                  </View>
                  <View style={styles.memberProfileDetail}>
                    <Ionicons name="business" size={20} color="#666" />
                    <Text style={styles.memberProfileDetailText}>{selectedMember.department}</Text>
                  </View>
                </View>
                
                <View style={styles.memberProfileSection}>
                  <Text style={styles.memberProfileSectionTitle}>Performance Metrics</Text>
                  <View style={styles.memberProfileMetrics}>
                    {selectedMember.department === 'Operations' && (
                      <>
                        <View style={styles.memberProfileMetric}>
                          <Text style={styles.memberProfileMetricLabel}>Delivery Accuracy</Text>
                          <View style={styles.memberProfileMetricBar}>
                            <View 
                              style={[
                                styles.memberProfileMetricFill,
                                { 
                                  width: `${getPerformanceMetric(selectedMember, 'deliveryAccuracy')}%`,
                                  backgroundColor: getScoreColor(getPerformanceMetric(selectedMember, 'deliveryAccuracy'))
                                }
                              ]} 
                            />
                          </View>
                          <Text style={styles.memberProfileMetricValue}>
                            {getPerformanceMetric(selectedMember, 'deliveryAccuracy')}%
                          </Text>
                        </View>
                        <View style={styles.memberProfileMetric}>
                          <Text style={styles.memberProfileMetricLabel}>Response Time</Text>
                          <View style={styles.memberProfileMetricBar}>
                            <View 
                              style={[
                                styles.memberProfileMetricFill,
                                { 
                                  width: `${getPerformanceMetric(selectedMember, 'responseTime')}%`,
                                  backgroundColor: getScoreColor(getPerformanceMetric(selectedMember, 'responseTime'))
                                }
                              ]} 
                            />
                          </View>
                          <Text style={styles.memberProfileMetricValue}>
                            {getPerformanceMetric(selectedMember, 'responseTime')}%
                          </Text>
                        </View>
                        <View style={styles.memberProfileMetric}>
                          <Text style={styles.memberProfileMetricLabel}>Customer Satisfaction</Text>
                          <View style={styles.memberProfileMetricBar}>
                            <View 
                              style={[
                                styles.memberProfileMetricFill,
                                { 
                                  width: `${getPerformanceMetric(selectedMember, 'customerSatisfaction')}%`,
                                  backgroundColor: getScoreColor(getPerformanceMetric(selectedMember, 'customerSatisfaction'))
                                }
                              ]} 
                            />
                          </View>
                          <Text style={styles.memberProfileMetricValue}>
                            {getPerformanceMetric(selectedMember, 'customerSatisfaction')}%
                          </Text>
                        </View>
                        <View style={styles.memberProfileMetric}>
                          <Text style={styles.memberProfileMetricLabel}>Route Optimization</Text>
                          <View style={styles.memberProfileMetricBar}>
                            <View 
                              style={[
                                styles.memberProfileMetricFill,
                                { 
                                  width: `${getPerformanceMetric(selectedMember, 'routeOptimization')}%`,
                                  backgroundColor: getScoreColor(getPerformanceMetric(selectedMember, 'routeOptimization'))
                                }
                              ]} 
                            />
                          </View>
                          <Text style={styles.memberProfileMetricValue}>
                            {getPerformanceMetric(selectedMember, 'routeOptimization')}%
                          </Text>
                        </View>
                      </>
                    )}
                  </View>
                </View>
                
                {Array.isArray(selectedMember.assignedContainers) && selectedMember.assignedContainers.length > 0 && (
                  <View style={styles.memberProfileSection}>
                    <Text style={styles.memberProfileSectionTitle}>Assigned Containers</Text>
                    <View style={styles.memberProfileContainers}>
                      {selectedMember.assignedContainers.map((containerId, idx) => (
                        <View key={idx} style={styles.memberProfileContainer}>
                          <MaterialIcons name="inventory" size={20} color="#FF6600" />
                          <Text style={styles.memberProfileContainerText}>{containerId}</Text>
                        </View>
                      ))}
                    </View>
                  </View>
                )}
                
                <View style={styles.memberProfileActions}>
                  <TouchableOpacity style={styles.memberProfileAction}>
                    <Ionicons name="call" size={24} color="#fff" />
                    <Text style={styles.memberProfileActionText}>Call</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.memberProfileAction}>
                    <Ionicons name="mail" size={24} color="#fff" />
                    <Text style={styles.memberProfileActionText}>Email</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.memberProfileAction}>
                    <Ionicons name="chatbubble" size={24} color="#fff" />
                    <Text style={styles.memberProfileActionText}>Message</Text>
                  </TouchableOpacity>
                </View>
              </ScrollView>
            </View>
          </View>
        </SafeAreaView>
      </Modal>
    );
  };
  
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.navigate('Main')}
        >
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Team Collaboration</Text>
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.headerButton}>
            <Ionicons name="settings-outline" size={24} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>
      
      <View style={styles.tabs}>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'team' && styles.activeTab]}
          onPress={() => setActiveTab('team')}
        >
          <Ionicons 
            name="people" 
            size={20} 
            color={activeTab === 'team' ? '#FF6600' : '#666'} 
          />
          <Text style={[
            styles.tabText,
            activeTab === 'team' && styles.activeTabText
          ]}>Team Directory</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'chat' && styles.activeTab]}
          onPress={() => setActiveTab('chat')}
        >
          <Ionicons 
            name="chatbubbles" 
            size={20} 
            color={activeTab === 'chat' ? '#FF6600' : '#666'} 
          />
          <Text style={[
            styles.tabText,
            activeTab === 'chat' && styles.activeTabText
          ]}>Team Chat</Text>
        </TouchableOpacity>
      </View>
      
      {activeTab === 'team' ? renderTeamContent() : renderChatContent()}
      
      {renderMemberDetailsModal()}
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
    paddingVertical: 15,
    backgroundColor: '#FF6600',
  },
  backButton: {
    padding: 5,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerButton: {
    marginLeft: 15,
  },
  tabs: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: '#FF6600',
  },
  tabText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 5,
  },
  activeTabText: {
    color: '#FF6600',
    fontWeight: '500',
  },
  tabContent: {
    flex: 1,
  },
  tabContentContainer: {
    paddingBottom: 20,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 8,
    marginHorizontal: 15,
    marginVertical: 15,
    paddingHorizontal: 15,
    paddingVertical: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#333',
  },
  teamDirectory: {
    paddingHorizontal: 15,
    paddingBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  teamMemberCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  teamMemberHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  teamMemberInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  teamMemberAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 10,
  },
  teamMemberName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  teamMemberRole: {
    fontSize: 14,
    color: '#666',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '500',
  },
  teamMemberDetails: {
    marginBottom: 15,
  },
  teamMemberDetail: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  teamMemberDetailText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 5,
  },
  performanceMetrics: {
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    padding: 10,
    marginBottom: 15,
  },
  performanceTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
    marginBottom: 10,
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  metricItem: {
    width: '48%',
    marginBottom: 10,
  },
  metricLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 5,
  },
  metricValue: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    alignItems: 'center',
  },
  metricValueText: {
    fontSize: 14,
    fontWeight: '500',
  },
  assignedContainers: {
    marginBottom: 15,
  },
  assignedContainersTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
    marginBottom: 10,
  },
  containersList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  containerBadge: {
    backgroundColor: 'rgba(255, 102, 0, 0.1)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    marginRight: 5,
    marginBottom: 5,
  },
  containerBadgeText: {
    fontSize: 12,
    color: '#FF6600',
  },
  teamMemberActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  teamMemberAction: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
    padding: 10,
  },
  teamMemberActionText: {
    fontSize: 12,
    color: '#666',
    marginTop: 5,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 30,
  },
  emptyStateText: {
    fontSize: 16,
    color: '#999',
    marginTop: 10,
    textAlign: 'center',
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: '#999',
    marginTop: 5,
    textAlign: 'center',
  },
  chatContainer: {
    flex: 1,
    padding: 15,
  },
  chatMessages: {
    flex: 1,
  },
  chatMessagesContainer: {
    paddingBottom: 20,
  },
  chatMessage: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  outgoingMessage: {
    justifyContent: 'flex-end',
  },
  incomingMessage: {
    justifyContent: 'flex-start',
  },
  chatAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },
  chatBubble: {
    maxWidth: '70%',
    padding: 12,
    borderRadius: 18,
  },
  outgoingBubble: {
    backgroundColor: '#FF6600',
    borderBottomRightRadius: 4,
  },
  incomingBubble: {
    backgroundColor: '#fff',
    borderBottomLeftRadius: 4,
  },
  chatSender: {
    fontSize: 12,
    fontWeight: '500',
    color: '#666',
    marginBottom: 5,
  },
  chatContent: {
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
  },
  chatTimestamp: {
    fontSize: 10,
    color: '#999',
    alignSelf: 'flex-end',
    marginTop: 5,
  },
  chatInput: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 5,
    marginTop: 15,
  },
  chatInputField: {
    flex: 1,
    fontSize: 14,
    color: '#333',
    maxHeight: 100,
    paddingVertical: 10,
  },
  chatSendButton: {
    backgroundColor: '#FF6600',
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },
  chatSendButtonDisabled: {
    backgroundColor: '#ccc',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 10,
    width: '90%',
    maxHeight: '80%',
    overflow: 'hidden',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  modalCloseButton: {
    padding: 5,
  },
  modalBody: {
    padding: 15,
  },
  memberProfileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  memberProfileAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginRight: 15,
  },
  memberProfileInfo: {
    flex: 1,
  },
  memberProfileName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  memberProfileRole: {
    fontSize: 16,
    color: '#666',
    marginBottom: 10,
  },
  memberProfileStatus: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  memberProfileStatusText: {
    fontSize: 12,
    fontWeight: '500',
  },
  memberProfileSection: {
    marginBottom: 20,
  },
  memberProfileSectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  memberProfileDetail: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  memberProfileDetailText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 10,
  },
  memberProfileMetrics: {
    
  },
  memberProfileMetric: {
    marginBottom: 15,
  },
  memberProfileMetricLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  memberProfileMetricBar: {
    height: 8,
    backgroundColor: '#eee',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 5,
  },
  memberProfileMetricFill: {
    height: '100%',
    borderRadius: 4,
  },
  memberProfileMetricValue: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
    textAlign: 'right',
  },
  memberProfileContainers: {
    
  },
  memberProfileContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 102, 0, 0.1)',
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 8,
    marginBottom: 10,
  },
  memberProfileContainerText: {
    fontSize: 14,
    color: '#FF6600',
    marginLeft: 10,
  },
  memberProfileActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  memberProfileAction: {
    flex: 1,
    backgroundColor: '#FF6600',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
    marginHorizontal: 5,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  memberProfileActionText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 5,
  },
});
