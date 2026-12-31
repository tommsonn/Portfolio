import React, { useState, useEffect } from 'react';
import { 
  Upload, Trash2, File, Mail, CheckCircle, XCircle, 
  LogOut, Home, Settings, Download, Search, Filter,
  Bell, User, Calendar, Clock, AlertCircle, Eye,
  Download as DownloadIcon, RefreshCw, ChevronDown,
  PieChart, MessageSquare, FileText, Shield, Activity,
  Info, Lock, TrendingUp, Users, Briefcase, Star,
  Zap, Globe, Coffee, Heart
} from 'lucide-react';

function Admin() {
  const [cvs, setCVs] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [password, setPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState('cvs');
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [sessionTimeout, setSessionTimeout] = useState(null);
  const [isDeleting, setIsDeleting] = useState(null);
  const [isMarkingRead, setIsMarkingRead] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showNotifications, setShowNotifications] = useState(false);
  const [stats, setStats] = useState({
    totalCVs: 0,
    totalMessages: 0,
    unreadMessages: 0,
    thisWeek: 0
  });

  // Use environment variable for API URL or fallback to localhost for development
  const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
  const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || 'admin123';
  const SESSION_TIMEOUT = 30 * 60 * 1000;

  useEffect(() => {
    if (isAuthenticated) {
      fetchCVs();
      fetchContacts();
      startSessionTimer();
    }
    return () => {
      if (sessionTimeout) clearTimeout(sessionTimeout);
    };
  }, [isAuthenticated]);

  useEffect(() => {
    if (isAuthenticated) {
      const interval = setInterval(() => {
        checkNewMessages();
      }, 30000);
      return () => clearInterval(interval);
    }
  }, [isAuthenticated, unreadCount]);

  useEffect(() => {
    if (isAuthenticated && contacts.length > 0 && cvs.length > 0) {
      const thisWeek = contacts.filter(c => {
        const date = new Date(c.createdAt);
        const now = new Date();
        const weekAgo = new Date(now.setDate(now.getDate() - 7));
        return date > weekAgo;
      }).length;
      
      setStats({
        totalCVs: cvs.length,
        totalMessages: contacts.length,
        unreadMessages: unreadCount,
        thisWeek: thisWeek
      });
    }
  }, [cvs, contacts, unreadCount]);

  const startSessionTimer = () => {
    if (sessionTimeout) clearTimeout(sessionTimeout);
    const timeout = setTimeout(() => {
      handleLogout();
      showNotification('Session expired due to inactivity', 'info');
    }, SESSION_TIMEOUT);
    setSessionTimeout(timeout);
  };

  const resetSessionTimer = () => {
    startSessionTimer();
  };

  const handleAuthenticate = (e) => {
    e.preventDefault();
    
    try {
      if (password === ADMIN_PASSWORD) {
        setIsAuthenticated(true);
        setPassword('');
        setMessage('');
        showNotification('Welcome back! Login successful', 'success');
      } else {
        setMessage('Invalid password');
        showNotification('Login failed', 'error');
      }
    } catch (error) {
      setMessage('Authentication failed');
      showNotification('Authentication error', 'error');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCVs([]);
    setContacts([]);
    setUnreadCount(0);
    if (sessionTimeout) clearTimeout(sessionTimeout);
    showNotification('Logged out successfully', 'info');
  };

  const fetchCVs = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/cv/list`);
      if (response.ok) {
        const data = await response.json();
        setCVs(data);
      }
    } catch (error) {
      showNotification('Failed to fetch CVs', 'error');
      console.error(error);
    }
  };

  const fetchContacts = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE_URL}/contact/list`);
      if (response.ok) {
        const data = await response.json();
        setContacts(data);
        setUnreadCount(data.filter(c => !c.read).length);
      }
    } catch (error) {
      showNotification('Failed to fetch contacts', 'error');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const checkNewMessages = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/contact/unread-count`);
      if (response.ok) {
        const data = await response.json();
        if (data.count && data.count > unreadCount) {
          showNotification(`${data.count - unreadCount} new message(s) received`, 'info');
          fetchContacts();
        }
      }
    } catch (error) {
      console.error('Error checking new messages:', error);
    }
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    
    if (!file) {
      showNotification('Please select a file', 'error');
      return;
    }

    if (file.type !== 'application/pdf') {
      showNotification('Only PDF files are allowed', 'error');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      showNotification('File size must be less than 5MB', 'error');
      return;
    }

    const formData = new FormData();
    formData.append('cv', file);

    try {
      setUploading(true);
      const response = await fetch(`${API_BASE_URL}/cv/upload`, {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        const result = await response.json();
        showNotification('CV uploaded successfully!', 'success');
        fetchCVs();
        resetSessionTimer();
        if (e.target) e.target.value = '';
      } else {
        const error = await response.json();
        showNotification(error.error || 'Upload failed', 'error');
      }
    } catch (error) {
      console.error('Upload error:', error);
      showNotification('Error uploading file. Please try again.', 'error');
    } finally {
      setUploading(false);
    }
  };

  const handleDeleteCV = async (id) => {
    if (!window.confirm('Are you sure you want to delete this CV? This action cannot be undone.')) {
      return;
    }

    try {
      setIsDeleting(id);
      const response = await fetch(`${API_BASE_URL}/cv/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        showNotification('CV deleted successfully', 'success');
        setCVs(prev => prev.filter(cv => cv._id !== id));
        resetSessionTimer();
      } else {
        const error = await response.json();
        showNotification(error.error || 'Failed to delete CV', 'error');
      }
    } catch (error) {
      showNotification('Error deleting CV', 'error');
      console.error(error);
    } finally {
      setIsDeleting(null);
    }
  };

  const handleViewCV = (cv) => {
    try {
      window.open(`${API_BASE_URL}/cv/download/${cv._id}`, '_blank');
    } catch (error) {
      showNotification('Error opening CV', 'error');
      console.error(error);
    }
  };

  const handleDownloadCV = (cv) => {
    try {
      showNotification('Downloading CV...', 'info');
      window.open(`${API_BASE_URL}/cv/download/${cv._id}`, '_blank');
    } catch (error) {
      showNotification('Error downloading CV', 'error');
      console.error(error);
    }
  };

  const handleMarkAsRead = async (id) => {
    try {
      setIsMarkingRead(id);
      const response = await fetch(`${API_BASE_URL}/contact/${id}/read`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setContacts(prevContacts => 
          prevContacts.map(contact => 
            contact._id === id ? { ...contact, read: true } : contact
          )
        );
        
        setUnreadCount(prev => Math.max(0, prev - 1));
        showNotification('Message marked as read', 'success');
        resetSessionTimer();
      } else {
        showNotification(data.message || 'Failed to mark as read', 'error');
      }
    } catch (error) {
      console.error('Error updating message:', error);
      showNotification('Error updating message', 'error');
    } finally {
      setIsMarkingRead(null);
    }
  };

  const handleDeleteContact = async (id) => {
    if (!window.confirm('Are you sure you want to delete this message? This action cannot be undone.')) {
      return;
    }

    try {
      setIsDeleting(id);
      const response = await fetch(`${API_BASE_URL}/contact/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        const deletedContact = contacts.find(c => c._id === id);
        if (deletedContact && !deletedContact.read) {
          setUnreadCount(prev => Math.max(0, prev - 1));
        }
        
        setContacts(prevContacts => prevContacts.filter(c => c._id !== id));
        showNotification('Message deleted successfully', 'success');
        resetSessionTimer();
      } else {
        const error = await response.json();
        showNotification(error.message || 'Failed to delete message', 'error');
      }
    } catch (error) {
      showNotification('Error deleting message', 'error');
      console.error(error);
    } finally {
      setIsDeleting(null);
    }
  };

  const showNotification = (msg, type) => {
    const id = Date.now();
    setNotifications(prev => [...prev, { id, message: msg, type }]);
    
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 5000);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const filteredContacts = contacts.filter(contact => {
    const matchesSearch = 
      contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contact.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contact.subject.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (filterStatus === 'unread') return matchesSearch && !contact.read;
    if (filterStatus === 'read') return matchesSearch && contact.read;
    return matchesSearch;
  });

  // Handle user activity to reset session timer
  useEffect(() => {
    if (isAuthenticated) {
      const events = ['mousedown', 'keydown', 'scroll', 'mousemove'];
      const resetTimer = () => resetSessionTimer();
      
      events.forEach(event => {
        window.addEventListener(event, resetTimer);
      });

      return () => {
        events.forEach(event => {
          window.removeEventListener(event, resetTimer);
        });
      };
    }
  }, [isAuthenticated]);

  // ============================================
  // LOGIN PAGE - Light & Dark Mode Responsive
  // ============================================
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-[#061520] dark:via-[#0A1F2E] dark:to-[#061520] flex items-center justify-center p-4 relative overflow-hidden transition-colors duration-300">
        {/* Background Glow */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-[#2DD4BF] rounded-full opacity-20 dark:opacity-20 blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-[#0D9488] rounded-full opacity-20 dark:opacity-20 blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="relative w-full max-w-md">
          <div className="bg-white/90 dark:bg-[#0F2533]/90 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-slate-200 dark:border-[#1E3A4A] transition-colors duration-300">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-[#2DD4BF] to-[#0D9488] rounded-2xl mb-4 shadow-lg shadow-[#2DD4BF]/30 animate-pulse">
                <Shield className="w-10 h-10 text-[#061520]" />
              </div>
              <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Admin Portal</h1>
              <p className="text-slate-500 dark:text-[#94A3B8]">Secure access to your portfolio dashboard</p>
            </div>

            <form onSubmit={handleAuthenticate} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700 dark:text-[#CBD5E1]">Password</label>
                <div className="relative">
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 dark:bg-[#0A1F2E] border border-slate-200 dark:border-[#1E3A4A] rounded-xl text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#2DD4BF]/50 focus:border-transparent transition-all"
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    autoFocus
                  />
                  <Lock className="absolute right-4 top-3.5 w-5 h-5 text-slate-400 dark:text-[#64748B]" />
                </div>
              </div>

              {message && (
                <div className="bg-red-50 dark:bg-red-500/15 border border-red-200 dark:border-red-500/40 rounded-lg p-3 flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-red-500 dark:text-red-400" />
                  <p className="text-red-600 dark:text-red-300 text-sm">{message}</p>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-[#2DD4BF] to-[#0D9488] text-[#061520] rounded-xl font-semibold hover:shadow-lg hover:shadow-[#2DD4BF]/25 transition-all duration-300 transform hover:scale-[1.02]"
              >
                Sign In
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-xs text-slate-400 dark:text-[#64748B]">
                ⚡ Secure admin area • Unauthorized access is monitored
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ============================================
  // DASHBOARD PAGE - Light & Dark Mode Responsive
  // ============================================
  return (
    <div
      className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-[#061520] dark:via-[#0A1F2E] dark:to-[#061520] transition-colors duration-300"
      onClick={resetSessionTimer}
    >
      {/* Notifications */}
      <div className="fixed top-4 right-4 z-50 space-y-2">
        {notifications.map(notification => (
          <div
            key={notification.id}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg transform transition-all duration-300 animate-slide-in backdrop-blur-sm ${
              notification.type === 'success' 
                ? 'bg-emerald-500/90 text-white border-l-4 border-emerald-300'
                : notification.type === 'error'
                ? 'bg-red-500/90 text-white border-l-4 border-red-300'
                : 'bg-[#0D9488]/95 text-white border-l-4 border-[#2DD4BF]'
            }`}
          >
            {notification.type === 'success' ? (
              <CheckCircle className="w-5 h-5" />
            ) : notification.type === 'error' ? (
              <XCircle className="w-5 h-5" />
            ) : (
              <Bell className="w-5 h-5" />
            )}
            <span className="text-sm font-medium">{notification.message}</span>
          </div>
        ))}
      </div>

      {/* Top Navigation */}
      <nav className="bg-white/90 dark:bg-[#0A1F2E]/95 backdrop-blur-md border-b border-slate-200 dark:border-[#1E3A4A] sticky top-0 z-40 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-r from-[#2DD4BF] to-[#0D9488] rounded-lg flex items-center justify-center shadow-md">
                  <Shield className="w-4 h-4 text-[#061520]" />
                </div>
                <span className="font-bold text-xl text-slate-900 dark:text-white">Portfolio Admin</span>
              </div>
              <span className="px-2 py-1 bg-emerald-50 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 text-xs rounded-full font-medium animate-pulse border border-emerald-200 dark:border-emerald-500/30">
                Live
              </span>
            </div>

            <div className="flex items-center gap-4">
              {/* Stats Badge */}
              <div className="hidden md:flex items-center gap-3 px-3 py-1.5 bg-slate-100 dark:bg-[#0F2533] rounded-lg border border-slate-200 dark:border-[#1E3A4A]">
                <div className="flex items-center gap-1">
                  <FileText className="w-4 h-4 text-[#0D9488] dark:text-[#2DD4BF]" />
                  <span className="text-sm font-medium text-slate-700 dark:text-[#CBD5E1]">{stats.totalCVs}</span>
                </div>
                <div className="w-px h-4 bg-slate-300 dark:bg-[#1E3A4A]"></div>
                <div className="flex items-center gap-1">
                  <MessageSquare className="w-4 h-4 text-[#0D9488] dark:text-[#2DD4BF]" />
                  <span className="text-sm font-medium text-slate-700 dark:text-[#CBD5E1]">{stats.totalMessages}</span>
                </div>
              </div>

              {/* Notification Bell */}
              <div className="relative">
                <button
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="p-2 text-slate-600 dark:text-[#CBD5E1] hover:bg-slate-100 dark:hover:bg-[#0F2533] rounded-lg transition-colors relative"
                >
                  <Bell className="w-5 h-5" />
                  {unreadCount > 0 && (
                    <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-ping"></span>
                  )}
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                      {unreadCount > 9 ? '9+' : unreadCount}
                    </span>
                  )}
                </button>

                {showNotifications && (
                  <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-[#0F2533] rounded-xl shadow-xl border border-slate-200 dark:border-[#1E3A4A] overflow-hidden z-50 animate-slideDown">
                    <div className="p-4 border-b border-slate-200 dark:border-[#1E3A4A] bg-gradient-to-r from-[#E0F2FE] to-[#CCFBF1] dark:from-[#1E3A4A] dark:to-[#0F2533]">
                      <h3 className="font-semibold text-slate-900 dark:text-white">Recent Activity</h3>
                      <p className="text-xs text-slate-500 dark:text-[#94A3B8] mt-1">Latest updates from your portfolio</p>
                    </div>
                    <div className="max-h-96 overflow-y-auto">
                      {contacts.slice(0, 5).map(contact => (
                        <div key={contact._id} className="p-4 hover:bg-slate-50 dark:hover:bg-[#112A3A] border-b border-slate-100 dark:border-[#1E3A4A] transition-colors">
                          <div className="flex items-start gap-3">
                            <div className="w-8 h-8 bg-[#2DD4BF]/10 dark:bg-[#2DD4BF]/15 rounded-full flex items-center justify-center flex-shrink-0">
                              <User className="w-4 h-4 text-[#0D9488] dark:text-[#2DD4BF]" />
                            </div>
                            <div className="flex-1">
                              <p className="text-sm text-slate-600 dark:text-[#CBD5E1]">
                                <span className="font-medium text-slate-900 dark:text-white">{contact.name}</span> sent a message
                              </p>
                              <p className="text-xs text-slate-500 dark:text-[#94A3B8] mt-1">{formatDate(contact.createdAt)}</p>
                            </div>
                            {!contact.read && (
                              <span className="w-2 h-2 bg-[#2DD4BF] rounded-full animate-pulse"></span>
                            )}
                          </div>
                        </div>
                      ))}
                      {contacts.length === 0 && (
                        <div className="p-8 text-center">
                          <Bell className="w-12 h-12 text-slate-300 dark:text-[#334155] mx-auto mb-3" />
                          <p className="text-sm text-slate-500 dark:text-[#94A3B8]">No recent activity</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* User Menu */}
              <div className="flex items-center gap-3">
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-medium text-slate-900 dark:text-white">Admin User</p>
                  <p className="text-xs text-slate-500 dark:text-[#94A3B8]">Super Administrator</p>
                </div>
                <div className="w-10 h-10 bg-gradient-to-r from-[#2DD4BF] to-[#0D9488] rounded-full flex items-center justify-center text-[#061520] font-semibold shadow-md">
                  A
                </div>
              </div>

              <button
                onClick={handleLogout}
                className="p-2 text-slate-600 dark:text-[#CBD5E1] hover:bg-slate-100 dark:hover:bg-[#0F2533] rounded-lg transition-colors"
                title="Sign Out"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white dark:bg-[#0F2533] rounded-2xl shadow-sm p-6 border border-slate-200 dark:border-[#1E3A4A] hover:shadow-md transition-all">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500 dark:text-[#94A3B8] mb-1">Total CVs</p>
                <p className="text-3xl font-bold text-slate-900 dark:text-white">{stats.totalCVs}</p>
                <p className="text-xs text-slate-500 dark:text-[#64748B] mt-2">Uploaded documents</p>
              </div>
              <div className="w-12 h-12 bg-[#2DD4BF]/10 dark:bg-[#2DD4BF]/15 rounded-xl flex items-center justify-center">
                <FileText className="w-6 h-6 text-[#0D9488] dark:text-[#2DD4BF]" />
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-[#0F2533] rounded-2xl shadow-sm p-6 border border-slate-200 dark:border-[#1E3A4A] hover:shadow-md transition-all">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500 dark:text-[#94A3B8] mb-1">Total Messages</p>
                <p className="text-3xl font-bold text-slate-900 dark:text-white">{stats.totalMessages}</p>
                <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-2 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  {stats.thisWeek} this week
                </p>
              </div>
              <div className="w-12 h-12 bg-[#0D9488]/10 dark:bg-[#0D9488]/20 rounded-xl flex items-center justify-center">
                <MessageSquare className="w-6 h-6 text-[#0D9488] dark:text-[#2DD4BF]" />
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-[#0F2533] rounded-2xl shadow-sm p-6 border border-slate-200 dark:border-[#1E3A4A] hover:shadow-md transition-all">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500 dark:text-[#94A3B8] mb-1">Unread Messages</p>
                <p className="text-3xl font-bold text-[#0D9488] dark:text-[#2DD4BF]">{stats.unreadMessages}</p>
                <p className="text-xs text-slate-500 dark:text-[#64748B] mt-2">Waiting for response</p>
              </div>
              <div className="w-12 h-12 bg-red-50 dark:bg-red-500/15 rounded-xl flex items-center justify-center">
                <Mail className="w-6 h-6 text-red-500 dark:text-red-400" />
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-[#2DD4BF] to-[#0D9488] rounded-2xl shadow-sm p-6 text-[#061520]">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#061520]/80 mb-1">Active Session</p>
                <p className="text-3xl font-bold">Live</p>
                <p className="text-xs text-[#061520]/70 mt-2">Activity resets timer</p>
              </div>
              <div className="w-12 h-12 bg-[#061520]/15 rounded-xl flex items-center justify-center">
                <Zap className="w-6 h-6 text-[#061520]" />
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white dark:bg-[#0F2533] rounded-2xl shadow-sm border border-slate-200 dark:border-[#1E3A4A] overflow-hidden">
          <div className="border-b border-slate-200 dark:border-[#1E3A4A]">
            <div className="flex">
              <button
                onClick={() => setActiveTab('cvs')}
                className={`px-6 py-4 font-medium text-sm transition-colors relative flex items-center gap-2 ${
                  activeTab === 'cvs'
                    ? 'text-[#0D9488] dark:text-[#2DD4BF] border-b-2 border-[#0D9488] dark:border-[#2DD4BF]'
                    : 'text-slate-600 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <FileText className="w-4 h-4" />
                CV Management
                {cvs.length > 0 && (
                  <span className="ml-2 px-2 py-0.5 bg-slate-100 dark:bg-[#112A3A] text-slate-600 dark:text-[#CBD5E1] text-xs rounded-full">
                    {cvs.length}
                  </span>
                )}
              </button>
              <button
                onClick={() => setActiveTab('contacts')}
                className={`px-6 py-4 font-medium text-sm transition-colors relative flex items-center gap-2 ${
                  activeTab === 'contacts'
                    ? 'text-[#0D9488] dark:text-[#2DD4BF] border-b-2 border-[#0D9488] dark:border-[#2DD4BF]'
                    : 'text-slate-600 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <MessageSquare className="w-4 h-4" />
                Contact Messages
                {unreadCount > 0 && (
                  <span className="ml-2 px-2 py-0.5 bg-[#2DD4BF] text-[#061520] text-xs rounded-full animate-pulse">
                    {unreadCount} new
                  </span>
                )}
              </button>
            </div>
          </div>

          <div className="p-6">
            {activeTab === 'cvs' ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Upload CV Card */}
                <div className="bg-gradient-to-br from-slate-50 to-slate-100 dark:from-[#0A1F2E] dark:to-[#112A3A] rounded-xl p-6 border border-slate-200 dark:border-[#1E3A4A]">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                    <Upload className="w-5 h-5 text-[#0D9488] dark:text-[#2DD4BF]" />
                    Upload New CV
                  </h3>

                  <input
                    type="file"
                    id="cv-upload-input"
                    accept=".pdf,application/pdf"
                    onChange={handleFileUpload}
                    disabled={uploading}
                    className="hidden"
                  />

                  <label
                    htmlFor="cv-upload-input"
                    className={`flex flex-col items-center justify-center w-full min-h-[240px] border-2 border-dashed rounded-xl cursor-pointer transition-all duration-300 ${
                      uploading
                        ? 'border-slate-300 bg-slate-100 dark:border-[#1E3A4A] dark:bg-[#0A1F2E] cursor-not-allowed opacity-60'
                        : 'border-slate-300 hover:border-[#2DD4BF] hover:bg-[#2DD4BF]/5 dark:border-[#1E3A4A] dark:hover:border-[#2DD4BF] dark:hover:bg-[#2DD4BF]/5 group'
                    }`}
                  >
                    <div className="flex flex-col items-center justify-center py-8 px-4 text-center">
                      <div
                        className={`w-16 h-16 mb-4 rounded-full flex items-center justify-center transition-transform duration-300 ${
                          uploading
                            ? 'bg-slate-200 dark:bg-[#112A3A]'
                            : 'bg-[#2DD4BF]/10 dark:bg-[#2DD4BF]/15 group-hover:scale-110'
                        }`}
                      >
                        <Upload className={`w-8 h-8 ${uploading ? 'text-slate-400' : 'text-[#0D9488] dark:text-[#2DD4BF]'}`} />
                      </div>
                      <p className="mb-2 text-sm font-medium text-slate-700 dark:text-[#CBD5E1]">
                        {uploading ? 'Uploading...' : 'Click to upload your CV'}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-[#94A3B8]">
                        PDF files only (Max 5MB)
                      </p>
                      {!uploading && (
                        <p className="mt-2 text-xs text-[#0D9488] dark:text-[#2DD4BF] opacity-0 group-hover:opacity-100 transition-opacity">
                          Click or drag and drop
                        </p>
                      )}
                    </div>
                  </label>

                  {uploading && (
                    <div className="mt-4 text-center">
                      <div className="inline-flex items-center gap-2 text-[#0D9488] dark:text-[#2DD4BF]">
                        <RefreshCw className="w-5 h-5 animate-spin" />
                        <span>Uploading your CV...</span>
                      </div>
                    </div>
                  )}

                  <div className="mt-4 p-4 bg-sky-50 dark:bg-[#2DD4BF]/5 rounded-lg border border-sky-200 dark:border-[#2DD4BF]/20">
                    <div className="flex items-start gap-3">
                      <Info className="w-5 h-5 text-sky-600 dark:text-[#2DD4BF] flex-shrink-0 mt-0.5" />
                      <p className="text-xs text-sky-700 dark:text-[#5EEAD4]">
                        Upload your CV in PDF format. The file will be automatically saved and users can download it from the homepage.
                      </p>
                    </div>
                  </div>
                </div>

                {/* CV List */}
                <div className="bg-gradient-to-br from-slate-50 to-slate-100 dark:from-[#0A1F2E] dark:to-[#112A3A] rounded-xl p-6 border border-slate-200 dark:border-[#1E3A4A]">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                      <FileText className="w-5 h-5 text-[#0D9488] dark:text-[#2DD4BF]" />
                      Uploaded CVs
                    </h3>
                    <button
                      onClick={fetchCVs}
                      className="p-2 hover:bg-slate-200 dark:hover:bg-[#1E3A4A] rounded-lg transition-colors"
                      title="Refresh"
                    >
                      <RefreshCw className="w-4 h-4 text-slate-600 dark:text-[#CBD5E1]" />
                    </button>
                  </div>

                  {loading ? (
                    <div className="flex flex-col items-center justify-center py-12">
                      <RefreshCw className="w-8 h-8 text-[#0D9488] dark:text-[#2DD4BF] animate-spin mb-4" />
                      <p className="text-sm text-slate-500 dark:text-[#94A3B8]">Loading CVs...</p>
                    </div>
                  ) : cvs.length === 0 ? (
                    <div className="text-center py-12">
                      <div className="w-16 h-16 mx-auto mb-4 bg-slate-200 dark:bg-[#1E3A4A] rounded-full flex items-center justify-center">
                        <File className="w-8 h-8 text-slate-400 dark:text-[#64748B]" />
                      </div>
                      <p className="text-sm text-slate-500 dark:text-[#94A3B8] mb-2">No CVs uploaded yet</p>
                      <p className="text-xs text-slate-400 dark:text-[#64748B]">Upload your first CV using the form on the left</p>
                    </div>
                  ) : (
                    <div className="space-y-3 max-h-96 overflow-y-auto pr-2 custom-scrollbar">
                      {cvs.map((cv) => (
                        <div
                          key={cv._id}
                          className="group bg-white dark:bg-[#0F2533] rounded-lg p-4 border border-slate-200 dark:border-[#1E3A4A] hover:shadow-md transition-all hover:border-[#2DD4BF]"
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3 flex-1 min-w-0">
                              <div className="w-10 h-10 bg-[#2DD4BF]/10 dark:bg-[#2DD4BF]/15 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                                <File className="w-5 h-5 text-[#0D9488] dark:text-[#2DD4BF]" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="font-medium text-slate-900 dark:text-white truncate" title={cv.originalName}>
                                  {cv.originalName}
                                </p>
                                <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-[#94A3B8] mt-1">
                                  <span className="flex items-center gap-1">
                                    <Calendar className="w-3 h-3" />
                                    {new Date(cv.uploadedAt).toLocaleDateString()}
                                  </span>
                                  <span className="flex items-center gap-1">
                                    <Clock className="w-3 h-3" />
                                    {new Date(cv.uploadedAt).toLocaleTimeString()}
                                  </span>
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                              <button
                                onClick={() => handleViewCV(cv)}
                                className="p-2 text-emerald-500 hover:bg-emerald-50 dark:hover:bg-emerald-500/15 rounded-lg transition-colors"
                                title="View CV"
                              >
                                <Eye className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleDownloadCV(cv)}
                                className="p-2 text-[#0D9488] dark:text-[#2DD4BF] hover:bg-[#2DD4BF]/10 dark:hover:bg-[#2DD4BF]/15 rounded-lg transition-colors"
                                title="Download CV"
                              >
                                <DownloadIcon className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleDeleteCV(cv._id)}
                                disabled={isDeleting === cv._id}
                                className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/15 rounded-lg transition-colors disabled:opacity-50"
                                title="Delete CV"
                              >
                                {isDeleting === cv._id ? (
                                  <RefreshCw className="w-4 h-4 animate-spin" />
                                ) : (
                                  <Trash2 className="w-4 h-4" />
                                )}
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ) : (
              /* Contacts Tab */
              <div>
                {/* Search and Filter Bar */}
                <div className="flex flex-col sm:flex-row gap-4 mb-6">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400 dark:text-[#64748B]" />
                    <input
                      type="text"
                      placeholder="Search messages by name, email, or subject..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 border border-slate-300 dark:border-[#1E3A4A] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2DD4BF]/50 bg-white dark:bg-[#0A1F2E] text-slate-900 dark:text-white transition-all"
                    />
                  </div>
                  <div className="flex gap-2">
                    <select
                      value={filterStatus}
                      onChange={(e) => setFilterStatus(e.target.value)}
                      className="px-4 py-2.5 border border-slate-300 dark:border-[#1E3A4A] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2DD4BF]/50 bg-white dark:bg-[#0A1F2E] text-slate-900 dark:text-white"
                    >
                      <option value="all">All Messages</option>
                      <option value="unread">Unread Only</option>
                      <option value="read">Read Only</option>
                    </select>
                  </div>
                </div>

                {loading ? (
                  <div className="flex flex-col items-center justify-center py-12">
                    <RefreshCw className="w-8 h-8 text-[#0D9488] dark:text-[#2DD4BF] animate-spin mb-4" />
                    <p className="text-sm text-slate-500 dark:text-[#94A3B8]">Loading messages...</p>
                  </div>
                ) : filteredContacts.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 mx-auto mb-4 bg-slate-200 dark:bg-[#1E3A4A] rounded-full flex items-center justify-center">
                      <Mail className="w-8 h-8 text-slate-400 dark:text-[#64748B]" />
                    </div>
                    <p className="text-sm text-slate-500 dark:text-[#94A3B8] mb-2">No messages found</p>
                    <p className="text-xs text-slate-400 dark:text-[#64748B]">Try adjusting your search or filter</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {filteredContacts.map((contact) => (
                      <div
                        key={contact._id}
                        className={`group bg-white dark:bg-[#0F2533] rounded-xl p-6 border-2 transition-all hover:shadow-lg ${
                          !contact.read
                            ? 'border-[#2DD4BF] shadow-lg shadow-[#2DD4BF]/10'
                            : 'border-slate-200 dark:border-[#1E3A4A] hover:border-slate-300 dark:hover:border-[#334155]'
                        }`}
                      >
                        <div className="flex flex-col lg:flex-row justify-between gap-6">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-3 flex-wrap">
                              <div className="flex items-center gap-2">
                                <div className="w-8 h-8 bg-[#2DD4BF]/10 dark:bg-[#2DD4BF]/15 rounded-full flex items-center justify-center">
                                  <User className="w-4 h-4 text-[#0D9488] dark:text-[#2DD4BF]" />
                                </div>
                                <h3 className="font-semibold text-slate-900 dark:text-white">
                                  {contact.name}
                                </h3>
                              </div>
                              {!contact.read && (
                                <span className="px-2 py-1 bg-[#2DD4BF] text-[#061520] text-xs rounded-full font-medium animate-pulse">
                                  New
                                </span>
                              )}
                              <span className="text-sm text-slate-500 dark:text-[#94A3B8]">
                                {contact.email}
                              </span>
                            </div>

                            <div className="mb-3">
                              <span className="text-sm font-medium text-slate-700 dark:text-[#CBD5E1]">Subject:</span>
                              <span className="text-sm text-slate-600 dark:text-[#94A3B8] ml-2">{contact.subject}</span>
                            </div>

                            <div className="bg-slate-50 dark:bg-[#0A1F2E] p-4 rounded-lg mb-3 border border-slate-200 dark:border-[#1E3A4A]">
                              <p className="text-slate-700 dark:text-[#CBD5E1] whitespace-pre-wrap">
                                {contact.message}
                              </p>
                            </div>

                            <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-[#64748B]">
                              <span className="flex items-center gap-1">
                                <Calendar className="w-3 h-3" />
                                {formatDate(contact.createdAt)}
                              </span>
                              <span className="flex items-center gap-1">
                                <Eye className="w-3 h-3" />
                                {contact.read ? 'Read' : 'Unread'}
                              </span>
                            </div>
                          </div>

                          <div className="flex lg:flex-col gap-2 justify-end">
                            {!contact.read && (
                              <button
                                onClick={() => handleMarkAsRead(contact._id)}
                                disabled={isMarkingRead === contact._id}
                                className="p-2 text-emerald-500 hover:bg-emerald-50 dark:hover:bg-emerald-500/15 rounded-lg transition-colors disabled:opacity-50"
                                title="Mark as read"
                              >
                                {isMarkingRead === contact._id ? (
                                  <RefreshCw className="w-5 h-5 animate-spin" />
                                ) : (
                                  <CheckCircle className="w-5 h-5" />
                                )}
                              </button>
                            )}
                            <button
                              onClick={() => handleDeleteContact(contact._id)}
                              disabled={isDeleting === contact._id}
                              className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/15 rounded-lg transition-colors disabled:opacity-50"
                              title="Delete message"
                            >
                              {isDeleting === contact._id ? (
                                <RefreshCw className="w-5 h-5 animate-spin" />
                              ) : (
                                <Trash2 className="w-5 h-5" />
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
          <a
            href="/"
            className="group p-4 bg-white dark:bg-[#0F2533] rounded-xl border border-slate-200 dark:border-[#1E3A4A] hover:border-[#2DD4BF] transition-all text-left block hover:shadow-md"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#2DD4BF]/10 dark:bg-[#2DD4BF]/15 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                <Home className="w-5 h-5 text-[#0D9488] dark:text-[#2DD4BF]" />
              </div>
              <div>
                <h4 className="font-medium text-slate-900 dark:text-white">View Site</h4>
                <p className="text-xs text-slate-500 dark:text-[#94A3B8]">Return to portfolio homepage</p>
              </div>
            </div>
          </a>

          <div className="p-4 bg-gradient-to-r from-[#E0F2FE] to-[#CCFBF1] dark:from-[#0F2533] dark:to-[#112A3A] rounded-xl border border-sky-200 dark:border-[#1E3A4A]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#2DD4BF]/20 dark:bg-[#2DD4BF]/15 rounded-lg flex items-center justify-center">
                <Coffee className="w-5 h-5 text-[#0D9488] dark:text-[#2DD4BF]" />
              </div>
              <div>
                <h4 className="font-medium text-slate-900 dark:text-white">Stay Productive</h4>
                <p className="text-xs text-slate-600 dark:text-[#94A3B8]">Keep up the great work!</p>
              </div>
            </div>
          </div>

          <div className="p-4 bg-gradient-to-r from-[#CCFBF1] to-[#E0F2FE] dark:from-[#112A3A] dark:to-[#0F2533] rounded-xl border border-[#2DD4BF]/30 dark:border-[#1E3A4A]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#2DD4BF]/20 dark:bg-[#2DD4BF]/15 rounded-lg flex items-center justify-center">
                <Heart className="w-5 h-5 text-[#0D9488] dark:text-[#2DD4BF]" />
              </div>
              <div>
                <h4 className="font-medium text-slate-900 dark:text-white">Portfolio Active</h4>
                <p className="text-xs text-slate-600 dark:text-[#94A3B8]">All systems operational</p>
              </div>
            </div>
          </div>
        </div>

        {/* Session Indicator */}
        <div className="fixed bottom-4 left-4 flex items-center gap-2 px-3 py-2 bg-white/90 dark:bg-[#0F2533]/90 backdrop-blur-sm rounded-lg shadow-lg border border-slate-200 dark:border-[#1E3A4A]">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
          <span className="text-xs text-slate-600 dark:text-[#94A3B8]">Session active • Activity resets timer</span>
        </div>
      </div>

      <style>{`
        @keyframes slide-in {
          from {
            opacity: 0;
            transform: translateX(100%);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .animate-slide-in {
          animation: slide-in 0.3s ease-out;
        }

        .animate-slideDown {
          animation: slideDown 0.2s ease-out;
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }

        .custom-scrollbar::-webkit-scrollbar-track {
          background: #e2e8f0;
          border-radius: 10px;
        }

        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #0D9488;
          border-radius: 10px;
        }

        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #2DD4BF;
        }

        .dark .custom-scrollbar::-webkit-scrollbar-track {
          background: #112A3A;
        }
      `}</style>
    </div>
  );
}

export default Admin;