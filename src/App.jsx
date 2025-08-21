import React, { useState, useEffect, createContext, useContext } from 'react';
import { Search, Plus, Edit2, Trash2, Eye, Download, X, Check, Building2, Mail, Phone, Users, TrendingUp, Filter, Settings, RotateCcw, Database } from 'lucide-react';

// Context for Vendor Management
const VendorContext = createContext();

const useVendors = () => {
  const context = useContext(VendorContext);
  if (!context) {
    throw new Error('useVendors must be used within VendorProvider');
  }
  return context;
};

// Initial sample data
const initialVendors = [
  {
    id: 1,
    name: 'Tech Solutions Inc',
    email: 'contact@techsolutions.com',
    phone: '+1-555-0101',
    status: 'Active',
    createdAt: '2024-01-15T10:30:00.000Z',
    updatedAt: '2024-01-15T10:30:00.000Z'
  },
  {
    id: 2,
    name: 'Global Services Ltd',
    email: 'info@globalservices.com',
    phone: '+1-555-0102',
    status: 'Active',
    createdAt: '2024-01-16T14:20:00.000Z',
    updatedAt: '2024-01-16T14:20:00.000Z'
  },
  {
    id: 3,
    name: 'Creative Agency',
    email: 'hello@creative.com',
    phone: '+1-555-0103',
    status: 'Inactive',
    createdAt: '2024-01-17T09:15:00.000Z',
    updatedAt: '2024-01-20T16:45:00.000Z'
  },
  {
    id: 4,
    name: 'Digital Marketing Pro',
    email: 'team@digitalmarketing.com',
    phone: '+1-555-0104',
    status: 'Active',
    createdAt: '2024-01-18T11:00:00.000Z',
    updatedAt: '2024-01-18T11:00:00.000Z'
  },
  {
    id: 5,
    name: 'Office Supplies Co',
    email: 'sales@officesupplies.com',
    phone: '+1-555-0105',
    status: 'Inactive',
    createdAt: '2024-01-19T13:30:00.000Z',
    updatedAt: '2024-01-22T10:15:00.000Z'
  }
];

// Local Storage Helper Functions
const STORAGE_KEY = 'vendor_management_data';

const loadVendorsFromStorage = () => {
  try {
    const storedVendors = localStorage.getItem(STORAGE_KEY);
    if (storedVendors) {
      const parsedVendors = JSON.parse(storedVendors);
      // Validate the data structure
      if (Array.isArray(parsedVendors) && parsedVendors.length > 0) {
        return parsedVendors;
      }
    }
  } catch (error) {
    console.error('Error loading vendors from localStorage:', error);
  }
  // Return initial vendors if no valid data in localStorage
  return initialVendors;
};

const saveVendorsToStorage = (vendors) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(vendors));
  } catch (error) {
    console.error('Error saving vendors to localStorage:', error);
  }
};

// Vendor Provider Component
const VendorProvider = ({ children }) => {
  const [vendors, setVendors] = useState(() => loadVendorsFromStorage());
  const [toast, setToast] = useState({ message: '', type: 'success', isVisible: false });

  // Save to localStorage whenever vendors change
  useEffect(() => {
    saveVendorsToStorage(vendors);
  }, [vendors]);

  // Show welcome message on first load
  useEffect(() => {
    const hasShownWelcome = sessionStorage.getItem('vendor_welcome_shown');
    if (!hasShownWelcome) {
      setTimeout(() => {
        const storedData = localStorage.getItem(STORAGE_KEY);
        if (storedData) {
          showToast('Welcome back! Your vendor data has been loaded.', 'info');
        } else {
          showToast('Welcome! Your data will be automatically saved locally.', 'info');
        }
        sessionStorage.setItem('vendor_welcome_shown', 'true');
      }, 1000);
    }
  }, []);

  const showToast = (message, type = 'success') => {
    setToast({ message, type, isVisible: true });
  };

  const hideToast = () => {
    setToast(prev => ({ ...prev, isVisible: false }));
  };

  const addVendor = (vendor) => {
    const newVendor = {
      ...vendor,
      id: Math.max(...vendors.map(v => v.id), 0) + 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setVendors(prevVendors => [...prevVendors, newVendor]);
    showToast(`Vendor "${vendor.name}" added successfully!`);
  };

  const updateVendor = (id, updatedVendor) => {
    setVendors(prevVendors =>
      prevVendors.map(vendor =>
        vendor.id === id
          ? { ...updatedVendor, id, updatedAt: new Date().toISOString() }
          : vendor
      )
    );
    showToast(`Vendor "${updatedVendor.name}" updated successfully!`);
  };

  const deleteVendor = (id) => {
    const vendor = vendors.find(v => v.id === id);
    setVendors(prevVendors => prevVendors.filter(vendor => vendor.id !== id));
    if (vendor) {
      showToast(`Vendor "${vendor.name}" deleted successfully!`);
    }
  };

  const getVendor = (id) => {
    return vendors.find(vendor => vendor.id === parseInt(id));
  };

  // Clear all vendors (useful for testing or reset functionality)
  const clearAllVendors = () => {
    setVendors([]);
    localStorage.removeItem(STORAGE_KEY);
    showToast('All vendor data cleared!', 'info');
  };

  // Reset to initial data
  const resetToInitialData = () => {
    setVendors(initialVendors);
    showToast('Data reset to sample vendors!', 'info');
  };

  return (
    <VendorContext.Provider value={{
      vendors,
      addVendor,
      updateVendor,
      deleteVendor,
      getVendor,
      clearAllVendors,
      resetToInitialData
    }}>
      {children}
      <Toast
        message={toast.message}
        type={toast.type}
        isVisible={toast.isVisible}
        onClose={hideToast}
      />
    </VendorContext.Provider>
  );
};

// Dashboard Stats Component
const DashboardStats = ({ vendors }) => {
  const activeVendors = vendors.filter(v => v.status === 'Active').length;
  const inactiveVendors = vendors.filter(v => v.status === 'Inactive').length;
  const totalVendors = vendors.length;

  const stats = [
    {
      title: 'Total Vendors',
      value: totalVendors,
      icon: Users,
      color: 'from-primary-500 to-primary-600',
      bgColor: 'from-primary-50 to-primary-100',
      textColor: 'text-primary-700'
    },
    {
      title: 'Active Vendors',
      value: activeVendors,
      icon: TrendingUp,
      color: 'from-success-500 to-success-600',
      bgColor: 'from-success-50 to-success-100',
      textColor: 'text-success-700'
    },
    {
      title: 'Inactive Vendors',
      value: inactiveVendors,
      icon: Users,
      color: 'from-danger-500 to-danger-600',
      bgColor: 'from-danger-50 to-danger-100',
      textColor: 'text-danger-700'
    }
  ];

  return (
    <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 xs:gap-4 sm:gap-6 mb-4 xs:mb-6 sm:mb-8">
      {stats.map((stat, index) => (
        <div
          key={stat.title}
          className={`bg-gradient-to-br ${stat.bgColor} rounded-lg xs:rounded-xl sm:rounded-2xl p-3 xs:p-4 sm:p-6 border border-gray-100 shadow-soft hover:shadow-medium transition-all duration-300 transform hover:scale-[1.02] animate-slide-up`}
          style={{ animationDelay: `${index * 100}ms` }}
        >
          <div className="flex items-center justify-between">
            <div className="min-w-0 flex-1">
              <p className="text-xs xs:text-xs sm:text-sm font-semibold text-gray-600 mb-1 truncate">{stat.title}</p>
              <p className={`text-xl xs:text-2xl sm:text-3xl font-bold ${stat.textColor}`}>{stat.value}</p>
            </div>
            <div className={`p-1.5 xs:p-2 sm:p-3 bg-gradient-to-r ${stat.color} rounded-md xs:rounded-lg sm:rounded-xl shadow-medium flex-shrink-0 ml-2 xs:ml-3`}>
              <stat.icon className="w-4 h-4 xs:w-5 xs:h-5 sm:w-6 sm:h-6 text-white" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

// Data Management Component
const DataManagement = ({ isOpen, onClose }) => {
  const { clearAllVendors, resetToInitialData, vendors } = useVendors();
  const [showConfirm, setShowConfirm] = useState(null);

  if (!isOpen) return null;

  const handleClearAll = () => {
    clearAllVendors();
    setShowConfirm(null);
    onClose();
  };

  const handleReset = () => {
    resetToInitialData();
    setShowConfirm(null);
    onClose();
  };

  const exportData = () => {
    const dataStr = JSON.stringify(vendors, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `vendor-data-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in p-2 xs:p-4">
      <div className="bg-gradient-to-br from-white to-gray-50 rounded-lg xs:rounded-xl sm:rounded-2xl p-3 xs:p-4 sm:p-6 lg:p-8 max-w-md w-full shadow-large animate-scale-in border border-gray-100 max-h-[95vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4 xs:mb-6">
          <div className="flex items-center gap-2 xs:gap-3">
            <div className="p-1.5 xs:p-2 sm:p-3 bg-gradient-to-r from-secondary-500 to-secondary-600 rounded-md xs:rounded-lg sm:rounded-xl">
              <Database className="w-4 h-4 xs:w-5 xs:h-5 sm:w-6 sm:h-6 text-white" />
            </div>
            <h3 className="text-base xs:text-lg sm:text-xl font-bold text-gray-800">Data Management</h3>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 p-1.5 xs:p-2 rounded-md xs:rounded-lg hover:bg-gray-100 transition-all duration-200"
          >
            <X className="w-4 h-4 xs:w-4 xs:h-4 sm:w-5 sm:h-5" />
          </button>
        </div>

        {showConfirm ? (
          <div className="space-y-4">
            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <p className="text-sm text-yellow-800">
                {showConfirm === 'clear'
                  ? 'This will permanently delete all vendor data. This action cannot be undone.'
                  : 'This will replace all current data with the default sample vendors.'
                }
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={showConfirm === 'clear' ? handleClearAll : handleReset}
                className="flex-1 bg-gradient-to-r from-danger-600 to-danger-700 text-white py-2 px-4 rounded-lg hover:from-danger-700 hover:to-danger-800 transition-all duration-200 text-sm font-semibold"
              >
                Confirm
              </button>
              <button
                onClick={() => setShowConfirm(null)}
                className="flex-1 bg-gradient-to-r from-gray-400 to-gray-500 text-white py-2 px-4 rounded-lg hover:from-gray-500 hover:to-gray-600 transition-all duration-200 text-sm font-semibold"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="text-sm text-gray-600 mb-4">
              <p>Current data: <span className="font-semibold">{vendors.length} vendors</span></p>
              <p className="text-xs text-gray-500 mt-1">Data is automatically saved to your browser's local storage</p>
            </div>

            <div className="space-y-3">
              <button
                onClick={exportData}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-success-600 to-success-700 text-white py-3 px-4 rounded-lg hover:from-success-700 hover:to-success-800 transition-all duration-200 text-sm font-semibold"
              >
                <Download className="w-4 h-4" />
                Export Data (JSON)
              </button>

              <button
                onClick={() => setShowConfirm('reset')}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-primary-600 to-primary-700 text-white py-3 px-4 rounded-lg hover:from-primary-700 hover:to-primary-800 transition-all duration-200 text-sm font-semibold"
              >
                <RotateCcw className="w-4 h-4" />
                Reset to Sample Data
              </button>

              <button
                onClick={() => setShowConfirm('clear')}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-danger-600 to-danger-700 text-white py-3 px-4 rounded-lg hover:from-danger-700 hover:to-danger-800 transition-all duration-200 text-sm font-semibold"
              >
                <Trash2 className="w-4 h-4" />
                Clear All Data
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Toast Notification Component
const Toast = ({ message, type = 'success', isVisible, onClose }) => {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onClose();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  if (!isVisible) return null;

  return (
    <div className="fixed top-2 xs:top-4 right-2 xs:right-4 z-50 animate-slide-down max-w-[calc(100vw-1rem)] xs:max-w-sm">
      <div className={`px-3 xs:px-4 py-2 xs:py-3 rounded-md xs:rounded-lg shadow-large flex items-center gap-2 ${
        type === 'success'
          ? 'bg-gradient-to-r from-success-500 to-success-600 text-white'
          : type === 'error'
          ? 'bg-gradient-to-r from-danger-500 to-danger-600 text-white'
          : 'bg-gradient-to-r from-primary-500 to-primary-600 text-white'
      }`}>
        <span className="text-xs xs:text-sm font-medium flex-1 min-w-0">{message}</span>
        <button
          onClick={onClose}
          className="text-white/80 hover:text-white transition-colors flex-shrink-0"
        >
          <X className="w-3 h-3 xs:w-4 xs:h-4" />
        </button>
      </div>
    </div>
  );
};

// Loading Component
const LoadingSpinner = () => (
  <div className="flex items-center justify-center py-12">
    <div className="relative">
      <div className="w-12 h-12 rounded-full border-4 border-gray-200"></div>
      <div className="w-12 h-12 rounded-full border-4 border-primary-500 border-t-transparent animate-spin absolute top-0 left-0"></div>
    </div>
  </div>
);

// Search and Filter Component
const SearchFilter = ({ searchTerm, setSearchTerm, statusFilter, setStatusFilter }) => {
  return (
    <div className="flex flex-col xs:flex-col sm:flex-row gap-3 xs:gap-4 sm:gap-6 mb-4 xs:mb-6 sm:mb-8 p-3 xs:p-4 sm:p-6 bg-gradient-to-r from-white to-gray-50 rounded-lg xs:rounded-xl sm:rounded-2xl shadow-soft border border-gray-100 backdrop-blur-sm animate-slide-down">
      <div className="flex-1 relative group">
        <Search className="absolute left-2.5 xs:left-3 sm:left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-3.5 h-3.5 xs:w-4 xs:h-4 sm:w-5 sm:h-5 group-focus-within:text-primary-500 transition-colors duration-200" />
        <input
          type="text"
          placeholder="Search vendors..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-8 xs:pl-10 sm:pl-12 pr-2.5 xs:pr-3 sm:pr-4 py-2 xs:py-2.5 sm:py-3 border border-gray-200 rounded-md xs:rounded-lg sm:rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white/80 backdrop-blur-sm transition-all duration-200 hover:shadow-medium text-gray-700 placeholder-gray-400 text-xs xs:text-sm sm:text-base"
        />
      </div>
      <div className="relative group xs:min-w-[140px] sm:min-w-[160px]">
        <Filter className="absolute left-2.5 xs:left-3 sm:left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-3.5 h-3.5 xs:w-4 xs:h-4 sm:w-5 sm:h-5 group-focus-within:text-primary-500 transition-colors duration-200" />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="w-full pl-8 xs:pl-10 sm:pl-12 pr-6 xs:pr-8 py-2 xs:py-2.5 sm:py-3 border border-gray-200 rounded-md xs:rounded-lg sm:rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white/80 backdrop-blur-sm transition-all duration-200 hover:shadow-medium text-gray-700 appearance-none cursor-pointer text-xs xs:text-sm sm:text-base"
        >
          <option value="All">All Status</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
        <div className="absolute inset-y-0 right-0 flex items-center pr-2 xs:pr-3 pointer-events-none">
          <svg className="w-3 h-3 xs:w-4 xs:h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
    </div>
  );
};

// Vendor Form Component
const VendorForm = ({ vendor = null, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    name: vendor?.name || '',
    email: vendor?.email || '',
    phone: vendor?.phone || '',
    status: vendor?.status || 'Active'
  });
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) newErrors.name = 'Vendor name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <div className="bg-gradient-to-br from-white to-gray-50 rounded-lg xs:rounded-xl sm:rounded-2xl shadow-large p-3 xs:p-4 sm:p-6 lg:p-8 border border-gray-100 animate-scale-in mx-1 xs:mx-2 sm:mx-0">
      <div className="flex items-center gap-2 xs:gap-3 mb-4 xs:mb-6 sm:mb-8">
        <div className="p-1.5 xs:p-2 sm:p-3 bg-gradient-to-r from-primary-500 to-primary-600 rounded-md xs:rounded-lg sm:rounded-xl shadow-medium">
          <Building2 className="w-4 h-4 xs:w-5 xs:h-5 sm:w-6 sm:h-6 text-white" />
        </div>
        <h2 className="text-lg xs:text-xl sm:text-2xl lg:text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
          {vendor ? 'Edit Vendor' : 'Add New Vendor'}
        </h2>
      </div>

      <div className="space-y-3 xs:space-y-4 sm:space-y-6">
        <div className="group">
          <label className="block text-xs xs:text-sm font-semibold text-gray-700 mb-1.5 xs:mb-2 group-focus-within:text-primary-600 transition-colors">
            <Building2 className="inline w-3 h-3 xs:w-4 xs:h-4 mr-1.5 xs:mr-2" />
            Vendor Name *
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={`w-full px-2.5 xs:px-3 sm:px-4 py-2 xs:py-2.5 sm:py-3 border rounded-md xs:rounded-lg sm:rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 bg-white/80 backdrop-blur-sm hover:shadow-medium text-xs xs:text-sm sm:text-base ${
              errors.name ? 'border-danger-500 ring-2 ring-danger-200' : 'border-gray-200'
            }`}
            placeholder="Enter vendor name"
          />
          {errors.name && <p className="text-danger-500 text-xs xs:text-xs sm:text-sm mt-1.5 xs:mt-2 flex items-center gap-1">
            <X className="w-3 h-3 xs:w-3 xs:h-3 sm:w-4 sm:h-4" />
            {errors.name}
          </p>}
        </div>

        <div className="group">
          <label className="block text-sm font-semibold text-gray-700 mb-2 group-focus-within:text-primary-600 transition-colors">
            <Mail className="inline w-4 h-4 mr-2" />
            Email Address *
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 border rounded-lg sm:rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 bg-white/80 backdrop-blur-sm hover:shadow-medium text-sm sm:text-base ${
              errors.email ? 'border-danger-500 ring-2 ring-danger-200' : 'border-gray-200'
            }`}
            placeholder="Enter email address"
          />
          {errors.email && <p className="text-danger-500 text-xs sm:text-sm mt-2 flex items-center gap-1">
            <X className="w-3 h-3 sm:w-4 sm:h-4" />
            {errors.email}
          </p>}
        </div>

        <div className="group">
          <label className="block text-sm font-semibold text-gray-700 mb-2 group-focus-within:text-primary-600 transition-colors">
            <Phone className="inline w-4 h-4 mr-2" />
            Phone Number *
          </label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 border rounded-lg sm:rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 bg-white/80 backdrop-blur-sm hover:shadow-medium text-sm sm:text-base ${
              errors.phone ? 'border-danger-500 ring-2 ring-danger-200' : 'border-gray-200'
            }`}
            placeholder="Enter phone number"
          />
          {errors.phone && <p className="text-danger-500 text-xs sm:text-sm mt-2 flex items-center gap-1">
            <X className="w-3 h-3 sm:w-4 sm:h-4" />
            {errors.phone}
          </p>}
        </div>

        <div className="group">
          <label className="block text-sm font-semibold text-gray-700 mb-2 group-focus-within:text-primary-600 transition-colors">
            <TrendingUp className="inline w-4 h-4 mr-2" />
            Status
          </label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border border-gray-200 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 bg-white/80 backdrop-blur-sm hover:shadow-medium appearance-none cursor-pointer text-sm sm:text-base"
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>

        <div className="flex flex-col xs:flex-col sm:flex-row gap-2.5 xs:gap-3 sm:gap-4 pt-3 xs:pt-4 sm:pt-6">
          <button
            type="button"
            onClick={handleSubmit}
            className="w-full sm:flex-1 bg-gradient-to-r from-primary-600 to-primary-700 text-white py-2.5 xs:py-3 px-3 xs:px-4 sm:px-6 rounded-md xs:rounded-lg sm:rounded-xl hover:from-primary-700 hover:to-primary-800 transition-all duration-200 flex items-center justify-center gap-1.5 xs:gap-2 shadow-medium hover:shadow-large transform hover:scale-[1.02] active:scale-[0.98] text-xs xs:text-sm sm:text-base font-semibold"
          >
            <Check className="w-3.5 h-3.5 xs:w-4 xs:h-4 sm:w-5 sm:h-5" />
            {vendor ? 'Update Vendor' : 'Add Vendor'}
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="w-full sm:flex-1 bg-gradient-to-r from-gray-500 to-gray-600 text-white py-2.5 xs:py-3 px-3 xs:px-4 sm:px-6 rounded-md xs:rounded-lg sm:rounded-xl hover:from-gray-600 hover:to-gray-700 transition-all duration-200 flex items-center justify-center gap-1.5 xs:gap-2 shadow-medium hover:shadow-large transform hover:scale-[1.02] active:scale-[0.98] text-xs xs:text-sm sm:text-base font-semibold"
          >
            <X className="w-3.5 h-3.5 xs:w-4 xs:h-4 sm:w-5 sm:h-5" />
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

// Confirmation Modal Component
const ConfirmationModal = ({ isOpen, onConfirm, onCancel, vendorName }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in p-4">
      <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 max-w-md w-full shadow-large animate-scale-in border border-gray-100">
        <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
          <div className="p-2 sm:p-3 bg-gradient-to-r from-danger-500 to-danger-600 rounded-lg sm:rounded-xl">
            <Trash2 className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-gray-800">Confirm Delete</h3>
        </div>
        <p className="text-gray-600 mb-6 sm:mb-8 leading-relaxed text-sm sm:text-base">
          Are you sure you want to delete vendor <span className="font-semibold text-gray-800">"{vendorName}"</span>?
          This action cannot be undone and will permanently remove all vendor data.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
          <button
            onClick={onConfirm}
            className="w-full sm:flex-1 bg-gradient-to-r from-danger-600 to-danger-700 text-white py-3 px-4 sm:px-6 rounded-lg sm:rounded-xl hover:from-danger-700 hover:to-danger-800 transition-all duration-200 shadow-medium hover:shadow-large transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 text-sm sm:text-base font-semibold"
          >
            <Trash2 className="w-4 h-4" />
            Delete
          </button>
          <button
            onClick={onCancel}
            className="w-full sm:flex-1 bg-gradient-to-r from-gray-400 to-gray-500 text-white py-3 px-4 sm:px-6 rounded-lg sm:rounded-xl hover:from-gray-500 hover:to-gray-600 transition-all duration-200 shadow-medium hover:shadow-large transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 text-sm sm:text-base font-semibold"
          >
            <X className="w-4 h-4" />
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

// Vendor Details Modal Component
const VendorDetailsModal = ({ vendor, onClose }) => {
  if (!vendor) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in p-4">
      <div className="bg-gradient-to-br from-white to-gray-50 rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 max-w-lg w-full shadow-large animate-scale-in border border-gray-100 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-start mb-6 sm:mb-8">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <div className="p-2 sm:p-3 bg-gradient-to-r from-primary-500 to-primary-600 rounded-lg sm:rounded-xl flex-shrink-0">
              <Eye className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </div>
            <h3 className="text-lg sm:text-xl lg:text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent truncate">
              Vendor Details
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 p-2 rounded-lg sm:rounded-xl hover:bg-gray-100 transition-all duration-200 flex-shrink-0 ml-2"
          >
            <X className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>
        <div className="space-y-4 sm:space-y-6">
          <div className="bg-white/80 backdrop-blur-sm rounded-lg sm:rounded-xl p-3 sm:p-4 border border-gray-100">
            <label className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-gray-500 mb-2">
              <Building2 className="w-3 h-3 sm:w-4 sm:h-4" />
              Vendor Name
            </label>
            <p className="text-base sm:text-lg font-medium text-gray-800 break-words">{vendor.name}</p>
          </div>
          <div className="bg-white/80 backdrop-blur-sm rounded-lg sm:rounded-xl p-3 sm:p-4 border border-gray-100">
            <label className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-gray-500 mb-2">
              <Mail className="w-3 h-3 sm:w-4 sm:h-4" />
              Email Address
            </label>
            <p className="text-base sm:text-lg font-medium text-gray-800 break-all">{vendor.email}</p>
          </div>
          <div className="bg-white/80 backdrop-blur-sm rounded-lg sm:rounded-xl p-3 sm:p-4 border border-gray-100">
            <label className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-gray-500 mb-2">
              <Phone className="w-3 h-3 sm:w-4 sm:h-4" />
              Phone Number
            </label>
            <p className="text-base sm:text-lg font-medium text-gray-800">{vendor.phone}</p>
          </div>
          <div className="bg-white/80 backdrop-blur-sm rounded-lg sm:rounded-xl p-3 sm:p-4 border border-gray-100">
            <label className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-gray-500 mb-2">
              <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4" />
              Status
            </label>
            <span className={`inline-flex items-center px-2 sm:px-3 py-1 sm:py-2 rounded-lg sm:rounded-xl text-xs sm:text-sm font-semibold ${
              vendor.status === 'Active'
                ? 'bg-gradient-to-r from-success-100 to-success-200 text-success-800 border border-success-300'
                : 'bg-gradient-to-r from-danger-100 to-danger-200 text-danger-800 border border-danger-300'
            }`}>
              <div className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full mr-1 sm:mr-2 ${
                vendor.status === 'Active' ? 'bg-success-500' : 'bg-danger-500'
              }`}></div>
              {vendor.status}
            </span>
          </div>
          <div className="bg-white/80 backdrop-blur-sm rounded-lg sm:rounded-xl p-3 sm:p-4 border border-gray-100">
            <label className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-gray-500 mb-2">
              <Users className="w-3 h-3 sm:w-4 sm:h-4" />
              Vendor ID
            </label>
            <p className="text-base sm:text-lg font-medium text-gray-800 font-mono">#{vendor.id}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// Vendor Table Component
const VendorTable = ({ vendors, onEdit, onDelete, onView }) => {
  const exportToCSV = () => {
    const headers = ['ID', 'Name', 'Email', 'Phone', 'Status'];
    const csvContent = [
      headers.join(','),
      ...vendors.map(vendor => [
        vendor.id,
        `"${vendor.name}"`,
        vendor.email,
        vendor.phone,
        vendor.status
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'vendors.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-gradient-to-br from-white to-gray-50 rounded-lg xs:rounded-xl sm:rounded-2xl shadow-large border border-gray-100 overflow-hidden animate-slide-up">
      <div className="p-3 xs:p-4 sm:p-6 border-b border-gray-100 bg-gradient-to-r from-white to-gray-50">
        <div className="flex flex-col xs:flex-col sm:flex-row sm:justify-between sm:items-center gap-2.5 xs:gap-3 sm:gap-0">
          <div className="flex items-center gap-2 xs:gap-3">
            <div className="p-1.5 xs:p-2 bg-gradient-to-r from-primary-500 to-primary-600 rounded-md xs:rounded-lg sm:rounded-xl">
              <Users className="w-3.5 h-3.5 xs:w-4 xs:h-4 sm:w-5 sm:h-5 text-white" />
            </div>
            <h3 className="text-base xs:text-lg sm:text-xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
              Vendors ({vendors.length})
            </h3>
          </div>
          <button
            onClick={exportToCSV}
            className="flex items-center justify-center gap-1.5 xs:gap-2 bg-gradient-to-r from-success-600 to-success-700 text-white px-2.5 xs:px-3 sm:px-4 py-1.5 xs:py-2 rounded-md xs:rounded-lg sm:rounded-xl hover:from-success-700 hover:to-success-800 transition-all duration-200 text-xs xs:text-xs sm:text-sm shadow-medium hover:shadow-large transform hover:scale-[1.02] active:scale-[0.98] w-full sm:w-auto"
          >
            <Download className="w-3 h-3 xs:w-3 xs:h-3 sm:w-4 sm:h-4" />
            Export CSV
          </button>
        </div>
      </div>
      
      {/* Desktop Table View */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                ID
              </th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                Name
              </th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                Email
              </th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                Phone
              </th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white/80 backdrop-blur-sm divide-y divide-gray-100">
            {vendors.map((vendor, index) => (
              <tr key={vendor.id} className="hover:bg-gradient-to-r hover:from-primary-50 hover:to-primary-100 transition-all duration-200 group" style={{ animationDelay: `${index * 50}ms` }}>
                <td className="px-6 py-5 whitespace-nowrap text-sm font-mono text-gray-700 group-hover:text-primary-700">
                  #{vendor.id}
                </td>
                <td className="px-6 py-5 whitespace-nowrap">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-primary-600 rounded-xl flex items-center justify-center">
                      <Building2 className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-sm font-semibold text-gray-900 group-hover:text-primary-700">
                      {vendor.name}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-5 whitespace-nowrap">
                  <div className="flex items-center gap-2 text-sm text-gray-700 group-hover:text-primary-700">
                    <Mail className="w-4 h-4 text-gray-400" />
                    {vendor.email}
                  </div>
                </td>
                <td className="px-6 py-5 whitespace-nowrap">
                  <div className="flex items-center gap-2 text-sm text-gray-700 group-hover:text-primary-700">
                    <Phone className="w-4 h-4 text-gray-400" />
                    {vendor.phone}
                  </div>
                </td>
                <td className="px-6 py-5 whitespace-nowrap">
                  <span className={`inline-flex items-center px-3 py-2 rounded-xl text-xs font-semibold ${
                    vendor.status === 'Active'
                      ? 'bg-gradient-to-r from-success-100 to-success-200 text-success-800 border border-success-300'
                      : 'bg-gradient-to-r from-danger-100 to-danger-200 text-danger-800 border border-danger-300'
                  }`}>
                    <div className={`w-2 h-2 rounded-full mr-2 ${
                      vendor.status === 'Active' ? 'bg-success-500' : 'bg-danger-500'
                    }`}></div>
                    {vendor.status}
                  </span>
                </td>
                <td className="px-6 py-5 whitespace-nowrap text-sm font-medium">
                  <div className="flex space-x-2">
                    <button
                      onClick={() => onView(vendor)}
                      className="p-2 text-primary-600 hover:text-primary-800 hover:bg-primary-100 rounded-xl transition-all duration-200 transform hover:scale-110"
                      title="View Details"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onEdit(vendor)}
                      className="p-2 text-secondary-600 hover:text-secondary-800 hover:bg-secondary-100 rounded-xl transition-all duration-200 transform hover:scale-110"
                      title="Edit Vendor"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onDelete(vendor)}
                      className="p-2 text-danger-600 hover:text-danger-800 hover:bg-danger-100 rounded-xl transition-all duration-200 transform hover:scale-110"
                      title="Delete Vendor"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card View */}
      <div className="lg:hidden space-y-3 xs:space-y-4 p-3 xs:p-4">
        {vendors.map((vendor, index) => (
          <div
            key={vendor.id}
            className="bg-white/90 backdrop-blur-sm rounded-lg xs:rounded-xl p-3 xs:p-4 border border-gray-100 shadow-soft hover:shadow-medium transition-all duration-200 animate-slide-up"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="flex items-start justify-between mb-2.5 xs:mb-3">
              <div className="flex items-center gap-2 xs:gap-3 min-w-0 flex-1">
                <div className="w-6 h-6 xs:w-8 xs:h-8 bg-gradient-to-r from-primary-500 to-primary-600 rounded-md xs:rounded-lg flex items-center justify-center flex-shrink-0">
                  <Building2 className="w-3 h-3 xs:w-4 xs:h-4 text-white" />
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="text-sm xs:text-base font-semibold text-gray-900 truncate">{vendor.name}</h4>
                  <p className="text-xs xs:text-xs text-gray-500 font-mono">#{vendor.id}</p>
                </div>
              </div>
              <span className={`inline-flex items-center px-1.5 xs:px-2 py-0.5 xs:py-1 rounded-md xs:rounded-lg text-xs xs:text-xs font-semibold flex-shrink-0 ${
                vendor.status === 'Active'
                  ? 'bg-gradient-to-r from-success-100 to-success-200 text-success-800 border border-success-300'
                  : 'bg-gradient-to-r from-danger-100 to-danger-200 text-danger-800 border border-danger-300'
              }`}>
                <div className={`w-1 h-1 xs:w-1.5 xs:h-1.5 rounded-full mr-1 ${
                  vendor.status === 'Active' ? 'bg-success-500' : 'bg-danger-500'
                }`}></div>
                {vendor.status}
              </span>
            </div>

            <div className="space-y-1.5 xs:space-y-2 mb-3 xs:mb-4">
              <div className="flex items-center gap-1.5 xs:gap-2 text-xs xs:text-sm text-gray-600">
                <Mail className="w-2.5 h-2.5 xs:w-3 xs:h-3 text-gray-400 flex-shrink-0" />
                <span className="truncate">{vendor.email}</span>
              </div>
              <div className="flex items-center gap-1.5 xs:gap-2 text-xs xs:text-sm text-gray-600">
                <Phone className="w-2.5 h-2.5 xs:w-3 xs:h-3 text-gray-400 flex-shrink-0" />
                <span>{vendor.phone}</span>
              </div>
            </div>

            <div className="flex justify-end space-x-1.5 xs:space-x-2 pt-1.5 xs:pt-2 border-t border-gray-100">
              <button
                onClick={() => onView(vendor)}
                className="p-1.5 xs:p-2 text-primary-600 hover:text-primary-800 hover:bg-primary-100 rounded-md xs:rounded-lg transition-all duration-200"
                title="View Details"
              >
                <Eye className="w-3.5 h-3.5 xs:w-4 xs:h-4" />
              </button>
              <button
                onClick={() => onEdit(vendor)}
                className="p-1.5 xs:p-2 text-secondary-600 hover:text-secondary-800 hover:bg-secondary-100 rounded-md xs:rounded-lg transition-all duration-200"
                title="Edit Vendor"
              >
                <Edit2 className="w-3.5 h-3.5 xs:w-4 xs:h-4" />
              </button>
              <button
                onClick={() => onDelete(vendor)}
                className="p-1.5 xs:p-2 text-danger-600 hover:text-danger-800 hover:bg-danger-100 rounded-md xs:rounded-lg transition-all duration-200"
                title="Delete Vendor"
              >
                <Trash2 className="w-3.5 h-3.5 xs:w-4 xs:h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {vendors.length === 0 && (
        <div className="text-center py-12 sm:py-16 animate-fade-in px-4">
          <div className="flex flex-col items-center gap-4">
            <div className="p-3 sm:p-4 bg-gradient-to-r from-gray-100 to-gray-200 rounded-xl sm:rounded-2xl">
              <Users className="w-8 h-8 sm:w-12 sm:h-12 text-gray-400" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-semibold text-gray-700 mb-2">No vendors found</h3>
              <p className="text-sm sm:text-base text-gray-500">No vendors match your current search criteria.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Pagination Component
const Pagination = ({ currentPage, totalPages, onPageChange }) => {

  // Show fewer pages on mobile
  const getVisiblePages = () => {
    const maxVisible = window.innerWidth < 640 ? 3 : 5;
    const start = Math.max(1, currentPage - Math.floor(maxVisible / 2));
    const end = Math.min(totalPages, start + maxVisible - 1);
    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  };

  const visiblePages = getVisiblePages();

  return (
    <div className="flex justify-center items-center space-x-1.5 xs:space-x-2 sm:space-x-3 mt-4 xs:mt-6 sm:mt-8 animate-slide-up px-2 xs:px-4">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-2 xs:px-3 sm:px-4 py-1.5 xs:py-2 rounded-md xs:rounded-lg sm:rounded-xl bg-white border border-gray-200 text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 hover:shadow-medium transition-all duration-200 transform hover:scale-105 disabled:hover:scale-100 text-xs xs:text-sm sm:text-base"
      >
        <span className="hidden xs:inline sm:inline">Previous</span>
        <span className="xs:hidden">Prev</span>
      </button>

      {currentPage > 3 && totalPages > 5 && (
        <>
          <button
            onClick={() => onPageChange(1)}
            className="px-3 sm:px-4 py-2 rounded-lg sm:rounded-xl bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 hover:shadow-medium transition-all duration-200 transform hover:scale-105 text-sm sm:text-base"
          >
            1
          </button>
          {currentPage > 4 && <span className="text-gray-400">...</span>}
        </>
      )}

      {visiblePages.map(page => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`px-3 sm:px-4 py-2 rounded-lg sm:rounded-xl transition-all duration-200 transform hover:scale-105 text-sm sm:text-base ${
            page === currentPage
              ? 'bg-gradient-to-r from-primary-600 to-primary-700 text-white shadow-medium'
              : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 hover:shadow-medium'
          }`}
        >
          {page}
        </button>
      ))}

      {currentPage < totalPages - 2 && totalPages > 5 && (
        <>
          {currentPage < totalPages - 3 && <span className="text-gray-400">...</span>}
          <button
            onClick={() => onPageChange(totalPages)}
            className="px-3 sm:px-4 py-2 rounded-lg sm:rounded-xl bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 hover:shadow-medium transition-all duration-200 transform hover:scale-105 text-sm sm:text-base"
          >
            {totalPages}
          </button>
        </>
      )}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="px-2 xs:px-3 sm:px-4 py-1.5 xs:py-2 rounded-md xs:rounded-lg sm:rounded-xl bg-white border border-gray-200 text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 hover:shadow-medium transition-all duration-200 transform hover:scale-105 disabled:hover:scale-100 text-xs xs:text-sm sm:text-base"
      >
        <span className="hidden xs:inline">Next</span>
        <span className="xs:hidden">Next</span>
      </button>
    </div>
  );
};

// Main App Component
const App = () => {
  const [currentView, setCurrentView] = useState('list');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [editingVendor, setEditingVendor] = useState(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [vendorToDelete, setVendorToDelete] = useState(null);
  const [viewingVendor, setViewingVendor] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [dataManagementOpen, setDataManagementOpen] = useState(false);
  const itemsPerPage = 5;

  const { vendors, addVendor, updateVendor, deleteVendor } = useVendors();

  // Filter vendors based on search and status
  const filteredVendors = vendors.filter(vendor => {
    const matchesSearch = vendor.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || vendor.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Pagination logic
  const totalPages = Math.ceil(filteredVendors.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedVendors = filteredVendors.slice(startIndex, startIndex + itemsPerPage);

  const handleAddVendor = (vendorData) => {
    addVendor(vendorData);
    setCurrentView('list');
  };

  const handleEditVendor = (vendorData) => {
    updateVendor(editingVendor.id, vendorData);
    setEditingVendor(null);
    setCurrentView('list');
  };

  const handleDeleteConfirm = () => {
    if (vendorToDelete) {
      deleteVendor(vendorToDelete.id);
      setDeleteModalOpen(false);
      setVendorToDelete(null);
    }
  };

  const openDeleteModal = (vendor) => {
    setVendorToDelete(vendor);
    setDeleteModalOpen(true);
  };

  // Reset pagination when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, statusFilter]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      <header className="bg-white/80 backdrop-blur-md shadow-soft border-b border-gray-100 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-2 xs:px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col xs:flex-col sm:flex-row sm:justify-between sm:items-center py-3 xs:py-4 sm:py-0 sm:h-20 gap-3 xs:gap-4 sm:gap-0">
            <div className="flex items-center gap-2 xs:gap-3 sm:gap-4">
              <div className="p-1.5 xs:p-2 sm:p-3 bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg xs:rounded-xl sm:rounded-2xl shadow-medium">
                <Building2 className="w-5 h-5 xs:w-6 xs:h-6 sm:w-8 sm:h-8 text-white" />
              </div>
              <div className="min-w-0 flex-1">
                <h1 className="text-lg xs:text-xl sm:text-2xl lg:text-3xl font-bold bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent truncate">
                  Vendor Management
                </h1>
                <p className="text-xs xs:text-xs sm:text-sm text-gray-500 mt-0.5 xs:mt-1 hidden xs:hidden sm:block">Manage your business partners efficiently</p>
              </div>
            </div>
            <nav className="flex space-x-1.5 xs:space-x-2 w-full sm:w-auto">
              <button
                onClick={() => setCurrentView('list')}
                className={`flex-1 sm:flex-none px-2 xs:px-3 sm:px-4 py-1.5 xs:py-2 rounded-md xs:rounded-lg sm:rounded-xl text-xs xs:text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center justify-center gap-1 xs:gap-2 ${
                  currentView === 'list'
                    ? 'bg-gradient-to-r from-primary-100 to-primary-200 text-primary-700 shadow-medium'
                    : 'text-gray-600 hover:text-primary-600 hover:bg-primary-50'
                }`}
              >
                <Users className="w-3 h-3 xs:w-3 xs:h-3 sm:w-4 sm:h-4" />
                <span className="hidden xs:inline sm:inline">Vendor List</span>
                <span className="xs:hidden sm:hidden">List</span>
              </button>
              <button
                onClick={() => setCurrentView('add')}
                className={`flex-1 sm:flex-none px-2 xs:px-3 sm:px-4 py-1.5 xs:py-2 rounded-md xs:rounded-lg sm:rounded-xl text-xs xs:text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center justify-center gap-1 xs:gap-2 ${
                  currentView === 'add'
                    ? 'bg-gradient-to-r from-primary-100 to-primary-200 text-primary-700 shadow-medium'
                    : 'text-gray-600 hover:text-primary-600 hover:bg-primary-50'
                }`}
              >
                <Plus className="w-3 h-3 xs:w-3 xs:h-3 sm:w-4 sm:h-4" />
                <span className="hidden xs:inline sm:inline">Add Vendor</span>
                <span className="xs:hidden sm:hidden">Add</span>
              </button>
              <button
                onClick={() => setDataManagementOpen(true)}
                className="flex-none px-1.5 xs:px-2 sm:px-3 py-1.5 xs:py-2 rounded-md xs:rounded-lg sm:rounded-xl text-xs xs:text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center justify-center gap-1 xs:gap-2 text-gray-600 hover:text-primary-600 hover:bg-primary-50"
                title="Data Management"
              >
                <Settings className="w-3 h-3 xs:w-3 xs:h-3 sm:w-4 sm:h-4" />
                <span className="hidden md:inline lg:inline">Settings</span>
              </button>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-3 xs:py-4 sm:py-6 lg:py-8 px-2 xs:px-4 sm:px-6 lg:px-8">
        {currentView === 'list' && !editingVendor && (
          <div className="relative">
            <DashboardStats vendors={vendors} />

            <SearchFilter
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              statusFilter={statusFilter}
              setStatusFilter={setStatusFilter}
            />

            <VendorTable
              vendors={paginatedVendors}
              onEdit={(vendor) => {
                setEditingVendor(vendor);
                setCurrentView('edit');
              }}
              onDelete={openDeleteModal}
              onView={setViewingVendor}
            />

            {totalPages > 1 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            )}

            {/* Mobile Floating Action Button */}
            <button
              onClick={() => setCurrentView('add')}
              className="fixed bottom-4 xs:bottom-6 right-4 xs:right-6 lg:hidden w-12 h-12 xs:w-14 xs:h-14 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-full shadow-large hover:shadow-xl transition-all duration-200 flex items-center justify-center z-30 transform hover:scale-110 active:scale-95"
              aria-label="Add Vendor"
            >
              <Plus className="w-5 h-5 xs:w-6 xs:h-6" />
            </button>
          </div>
        )}

        {currentView === 'add' && (
          <VendorForm
            onSubmit={handleAddVendor}
            onCancel={() => setCurrentView('list')}
          />
        )}

        {currentView === 'edit' && editingVendor && (
          <VendorForm
            vendor={editingVendor}
            onSubmit={handleEditVendor}
            onCancel={() => {
              setEditingVendor(null);
              setCurrentView('list');
            }}
          />
        )}
      </main>

      <ConfirmationModal
        isOpen={deleteModalOpen}
        onConfirm={handleDeleteConfirm}
        onCancel={() => {
          setDeleteModalOpen(false);
          setVendorToDelete(null);
        }}
        vendorName={vendorToDelete?.name}
      />

      <VendorDetailsModal
        vendor={viewingVendor}
        onClose={() => setViewingVendor(null)}
      />

      <DataManagement
        isOpen={dataManagementOpen}
        onClose={() => setDataManagementOpen(false)}
      />
    </div>
  );
};

// Main App with Provider
const VendorManagementApp = () => {
  return (
    <VendorProvider>
      <App />
    </VendorProvider>
  );
};

export default VendorManagementApp;
