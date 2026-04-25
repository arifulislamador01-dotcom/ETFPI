import React, { useState, useEffect } from 'react';
import { Menu, X, Moon, Sun, Globe, LogOut, Send, Upload, Bell, User, Phone, MessageCircle, Home, BookOpen, BarChart3, Users, Brain, FileText, Zap, ChevronDown, AlertCircle, CheckCircle, Award, Calendar } from 'lucide-react';

const ElectricalTechnologyPortal = () => {
  // ============== STATE MANAGEMENT ==============
  const [currentPage, setCurrentPage] = useState('login');
  const [userType, setUserType] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [language, setLanguage] = useState('en');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  
  // Login form
  const [semester, setSemester] = useState('7');
  const [shift, setShift] = useState('1');
  const [rollNumber, setRollNumber] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [currentUser, setCurrentUser] = useState(null);

  // ============== STUDENT DATA (36 STUDENTS) ==============
  const students = [
    { id: 1, rollNo: '747155', name: 'MD. JUBORAJ HOSSEN', gpa: 3.42, semester: 7, shift: 1, phone: '+880 1700000001' },
    { id: 2, rollNo: '747157', name: 'TASFIQUR RAHMAN', gpa: 3.11, semester: 7, shift: 1, phone: '+880 1700000002' },
    { id: 3, rollNo: '747158', name: 'MD. RATUL MONDOL', gpa: 3.32, semester: 7, shift: 1, phone: '+880 1700000003' },
    { id: 4, rollNo: '747161', name: 'MD. SHAKIBUL ISLAM', gpa: 3.03, semester: 7, shift: 1, phone: '+880 1700000004' },
    { id: 5, rollNo: '747162', name: 'SALMAN MRIDHA', gpa: 3.58, semester: 7, shift: 1, phone: '+880 1700000005' },
    { id: 6, rollNo: '747168', name: 'MD JHAT SHEIKH', gpa: 2.8, semester: 7, shift: 1, phone: '+880 1700000006' },
    { id: 7, rollNo: '747173', name: 'LATIFUL ISLAM', gpa: 2.6, semester: 7, shift: 1, phone: '+880 1700000007' },
    { id: 8, rollNo: '747180', name: 'MD. HASIBUL ISLAM', gpa: 3.31, semester: 7, shift: 1, phone: '+880 1700000008' },
    { id: 9, rollNo: '747189', name: 'MD.ALIPUZUR ROHOMAN NAHIN', gpa: 3.05, semester: 7, shift: 1, phone: '+880 1700000009' },
    { id: 10, rollNo: '747192', name: 'MD. IBRAHIM ISLAM', gpa: 3.82, semester: 7, shift: 1, phone: '+880 1700000010' },
    { id: 11, rollNo: '747194', name: 'MD. TARIKUL ISLAM', gpa: 3.81, semester: 7, shift: 2, phone: '+880 1700000011' },
    { id: 12, rollNo: '747195', name: 'DIP K ARMOKER', gpa: 2.64, semester: 7, shift: 2, phone: '+880 1700000012' },
    { id: 13, rollNo: '747201', name: 'MD. ESTLAR HOSEN', gpa: 3.18, semester: 7, shift: 2, phone: '+880 1700000013' },
    { id: 14, rollNo: '747202', name: 'MD. HARZUL ISLAM', gpa: 3.59, semester: 7, shift: 2, phone: '+880 1700000014' },
    { id: 15, rollNo: '747205', name: 'MD.BILLAL HOSSEN', gpa: 3.53, semester: 7, shift: 2, phone: '+880 1700000015' },
    { id: 16, rollNo: '747213', name: 'MD. MONJIL KHONDOKAR', gpa: 2.98, semester: 7, shift: 2, phone: '+880 1700000016' },
    { id: 17, rollNo: '747217', name: 'MD. ENAMUL SHEIKH', gpa: 3.19, semester: 7, shift: 2, phone: '+880 1700000017' },
    { id: 18, rollNo: '747218', name: 'MD. MAHI (DIS)', gpa: 2.73, semester: 7, shift: 2, phone: '+880 1700000018' },
    { id: 19, rollNo: '747226', name: 'RUMIA AKTER (FEQ)', gpa: 3.44, semester: 7, shift: 1, phone: '+880 1700000019' },
    { id: 20, rollNo: '747228', name: 'MD. ARIFUL ISLAM', gpa: 3.13, semester: 7, shift: 1, phone: '+880 1700000020' },
    { id: 21, rollNo: '747229', name: 'SOHAN SHEIKH', gpa: 3.65, semester: 7, shift: 1, phone: '+880 1700000021' },
    { id: 22, rollNo: '747231', name: 'ABU TALHA', gpa: 3.17, semester: 7, shift: 1, phone: '+880 1700000022' },
    { id: 23, rollNo: '747235', name: 'BIDHAN SAHA', gpa: 3.18, semester: 7, shift: 1, phone: '+880 1700000023' },
    { id: 24, rollNo: '747236', name: 'ASHA KHATUN (FEQ)', gpa: 3.73, semester: 7, shift: 1, phone: '+880 1700000024' },
    { id: 25, rollNo: '747237', name: 'MD. EAMIN HOSSAIN', gpa: 3.2, semester: 7, shift: 1, phone: '+880 1700000025' },
    { id: 26, rollNo: '747253', name: 'ROTINA AKTER (FEQ)', gpa: 3.06, semester: 7, shift: 1, phone: '+880 1700000026' },
    { id: 27, rollNo: '747257', name: 'ROBIN HOSSIN', gpa: 3.15, semester: 7, shift: 2, phone: '+880 1700000027' },
    { id: 28, rollNo: '747258', name: 'AHAD BEPARY', gpa: 3.78, semester: 7, shift: 2, phone: '+880 1700000028' },
    { id: 29, rollNo: '747266', name: 'MD. SIAM MAHMUD', gpa: 2.75, semester: 7, shift: 2, phone: '+880 1700000029' },
    { id: 30, rollNo: '747267', name: 'ARAFIN SIDDIQUE AKASH', gpa: 3.93, semester: 7, shift: 2, phone: '+880 1700000030' },
    { id: 31, rollNo: '747270', name: 'JAHIDUL ISLAM', gpa: 3.44, semester: 7, shift: 2, phone: '+880 1700000031' },
    { id: 32, rollNo: '747277', name: 'JISAN ISLAM', gpa: 2.61, semester: 7, shift: 2, phone: '+880 1700000032' },
    { id: 33, rollNo: '747286', name: 'JAYEDBEEN FAHIM', gpa: 2.94, semester: 7, shift: 2, phone: '+880 1700000033' },
    { id: 34, rollNo: '747288', name: 'S. M MANUR HASAN RIFAT', gpa: 2.84, semester: 7, shift: 1, phone: '+880 1700000034' },
    { id: 35, rollNo: '747303', name: 'MD. SHAKIL AHOMAD RIMON', gpa: 2.65, semester: 7, shift: 1, phone: '+880 1700000035' },
    { id: 36, rollNo: '747306', name: 'MUSTAKIM BILLAH PRANTO', gpa: 3.42, semester: 7, shift: 1, phone: '+880 1700000036' }
  ];

  // ============== SUBJECT DATA (7 SUBJECTS) ==============
  const subjects = [
    { code: '25831', name: 'Business Communication', credits: 2, teacher: 'Sohel Molla', shortCode: 'SM' },
    { code: '25843', name: 'Innovation & Entrepreneurship', credits: 2, teacher: 'Hanida Akter', shortCode: 'HA' },
    { code: '26771', name: 'Electrical Machines-II', credits: 3, teacher: 'Md. Mostarum Hosen', shortCode: 'MH' },
    { code: '26772', name: 'Transmission and Distribution', credits: 3, teacher: 'Tasfiqur Rahman', shortCode: 'TR' },
    { code: '26773', name: 'Switch Gear and Protection', credits: 3, teacher: 'Rabiul Islam', shortCode: 'RI' },
    { code: '26774', name: 'Electrical Engineering Project-III', credits: 6, teacher: 'Racaud Karim', shortCode: 'RK' },
    { code: '26875', name: 'Automation Engineering & PLC', credits: 3, teacher: 'TafsiqurRahman', shortCode: 'TR' }
  ];

  // ============== TEACHERS DATA ==============
  const teachers = [
    { id: 1, name: 'Sohel Molla', subject: 'Business Communication', phone: '+880 1700000101', whatsapp: '+880 1700000101', email: 'sohel@fppi.edu.bd' },
    { id: 2, name: 'Hanida Akter', subject: 'Innovation & Entrepreneurship', phone: '+880 1700000102', whatsapp: '+880 1700000102', email: 'hanida@fppi.edu.bd' },
    { id: 3, name: 'Md. Mostarum Hosen', subject: 'Electrical Machines-II', phone: '+880 1700000103', whatsapp: '+880 1700000103', email: 'mostarum@fppi.edu.bd' },
    { id: 4, name: 'Tasfiqur Rahman', subject: 'Transmission and Distribution', phone: '+880 1700000104', whatsapp: '+880 1700000104', email: 'tasfiqur@fppi.edu.bd' },
    { id: 5, name: 'Rabiul Islam', subject: 'Switch Gear and Protection', phone: '+880 1700000105', whatsapp: '+880 1700000105', email: 'rabiul@fppi.edu.bd' }
  ];

  // ============== TRANSLATIONS ==============
  const translations = {
    en: {
      appName: 'Electrical Technology',
      subtitle: 'Faridpur Polytechnic Institute',
      tagline: 'Advanced Learning Portal',
      login: 'Login',
      logout: 'Logout',
      semester: 'Semester',
      shift: 'Shift',
      rollNumber: 'Roll Number',
      password: 'Password',
      studentLogin: 'Student Login',
      teacherLogin: 'Teacher Login',
      dashboard: 'Dashboard',
      subjects: 'Subjects',
      marks: 'Results',
      attendance: 'Attendance',
      resources: 'Resources',
      assignments: 'Assignments',
      chat: 'Chat',
      profile: 'Profile',
      teachers: 'Teachers',
      aiAssistant: 'AI Assistant',
      welcome: 'Welcome',
      notifications: 'Notifications',
      noData: 'No data available',
      selectSemester: 'Select Semester',
      selectShift: 'Select Shift',
      enterRoll: 'Enter Roll Number',
      enterPassword: 'Enter Password',
      invalidCredentials: 'Invalid credentials',
      loginSuccess: 'Login successful!',
      gpa: 'GPA',
      cgpa: 'CGPA',
      attendance: 'Attendance',
      subjects: 'Subjects',
      submit: 'Submit',
      cancel: 'Cancel'
    },
    bn: {
      appName: 'বৈদ্যুতিক প্রযুক্তি',
      subtitle: 'ফরিদপুর পলিটেকনিক ইনস্টিটিউট',
      tagline: 'উন্নত শিক্ষা পোর্টাল',
      login: 'লগইন করুন',
      logout: 'লগ আউট',
      semester: 'সেমিস্টার',
      shift: 'শিফট',
      rollNumber: 'রোল নম্বর',
      password: 'পাসওয়ার্ড',
      studentLogin: 'শিক্ষার্থী লগইন',
      teacherLogin: 'শিক্ষক লগইন',
      dashboard: 'ড্যাশবোর্ড',
      subjects: 'বিষয়',
      marks: 'ফলাফল',
      attendance: 'উপস্থিতি',
      resources: 'সম্পদ',
      assignments: 'নির্ধারিত কাজ',
      chat: 'চ্যাট',
      profile: 'প্রোফাইল',
      teachers: 'শিক্ষকগণ',
      aiAssistant: 'এআই সহায়ক',
      welcome: 'স্বাগতম',
      notifications: 'বিজ্ঞপ্তি',
      noData: 'কোনো ডেটা নেই',
      selectSemester: 'সেমিস্টার নির্বাচন করুন',
      selectShift: 'শিফট নির্বাচন করুন',
      enterRoll: 'রোল নম্বর প্রবেশ করুন',
      enterPassword: 'পাসওয়ার্ড প্রবেশ করুন',
      invalidCredentials: 'অবৈধ শংসাপত্র',
      loginSuccess: 'লগইন সফল!',
      gpa: 'জিপিএ',
      cgpa: 'সিজিপিএ',
      attendance: 'উপস্থিতি',
      subjects: 'বিষয়',
      submit: 'জমা দিন',
      cancel: 'বাতিল করুন'
    }
  };

  const t = translations[language];

  // ============== LOGIN HANDLER ==============
  const handleLogin = (e) => {
    e.preventDefault();
    setLoginError('');

    if (userType === 'student') {
      const student = students.find(s => s.rollNo === rollNumber && s.semester === parseInt(semester) && s.shift === parseInt(shift));
      if (student) {
        setCurrentUser(student);
        setIsLoggedIn(true);
        setCurrentPage('dashboard');
      } else {
        setLoginError('Invalid Roll Number, Semester, or Shift');
      }
    } else if (userType === 'teacher') {
      if (password === 'teacher123') {
        setCurrentUser({ type: 'teacher', name: 'Teacher' });
        setIsLoggedIn(true);
        setCurrentPage('dashboard');
      } else {
        setLoginError('Invalid teacher password');
      }
    }
  };

  // ============== LOGIN PAGE COMPONENT ==============
  const LoginPage = () => (
    <div className={`min-h-screen flex items-center justify-center transition-all duration-500 ${
      isDarkMode 
        ? 'bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900' 
        : 'bg-gradient-to-br from-blue-50 via-white to-blue-50'
    }`}>
      {/* Electric animation background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className={`absolute top-20 left-20 w-72 h-72 rounded-full ${isDarkMode ? 'bg-blue-500/10' : 'bg-blue-300/10'} blur-3xl animate-pulse`}></div>
        <div className={`absolute bottom-20 right-20 w-96 h-96 rounded-full ${isDarkMode ? 'bg-indigo-500/10' : 'bg-indigo-300/10'} blur-3xl animate-pulse`}></div>
      </div>

      <div className="relative z-10 w-full max-w-md px-6">
        {/* Logo & Header */}
        <div className="text-center mb-8 animate-fadeIn">
          <div className="flex justify-center mb-4">
            <div className="relative">
              <Zap className="w-16 h-16 text-blue-600 dark:text-blue-400 animate-bounce" />
              <div className="absolute inset-0 rounded-full border-2 border-blue-600 dark:border-blue-400 animate-spin" style={{animationDuration: '2s'}}></div>
            </div>
          </div>
          <h1 className={`text-4xl font-bold mb-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
            {t.appName}
          </h1>
          <p className={`text-sm mb-1 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            {t.subtitle}
          </p>
          <p className="text-xs text-blue-600 dark:text-blue-400 font-semibold">
            {t.tagline}
          </p>
        </div>

        {/* Login Card */}
        <div className={`rounded-2xl backdrop-blur-md border transition-all duration-300 ${
          isDarkMode 
            ? 'bg-slate-800/50 border-blue-500/20 shadow-2xl shadow-blue-900/20' 
            : 'bg-white/80 border-blue-200/50 shadow-2xl shadow-blue-100/30'
        } p-8`}>
          {/* Error Message */}
          {loginError && (
            <div className={`mb-6 p-4 rounded-lg flex items-center gap-3 ${isDarkMode ? 'bg-red-900/30 border border-red-500/30 text-red-300' : 'bg-red-50 border border-red-200 text-red-700'}`}>
              <AlertCircle className="w-5 h-5" />
              <span className="text-sm">{loginError}</span>
            </div>
          )}

          {/* User Type Selection */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            <button
              onClick={() => { setUserType('student'); setLoginError(''); }}
              className={`py-3 px-4 rounded-lg font-semibold transition-all duration-300 transform ${
                userType === 'student'
                  ? isDarkMode 
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/50 scale-105' 
                    : 'bg-blue-600 text-white shadow-lg shadow-blue-400/50 scale-105'
                  : isDarkMode
                    ? 'bg-slate-700 text-gray-300 hover:bg-slate-600'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {t.studentLogin}
            </button>
            <button
              onClick={() => { setUserType('teacher'); setLoginError(''); }}
              className={`py-3 px-4 rounded-lg font-semibold transition-all duration-300 transform ${
                userType === 'teacher'
                  ? isDarkMode 
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/50 scale-105' 
                    : 'bg-indigo-600 text-white shadow-lg shadow-indigo-400/50 scale-105'
                  : isDarkMode
                    ? 'bg-slate-700 text-gray-300 hover:bg-slate-600'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {t.teacherLogin}
            </button>
          </div>

          {/* Form */}
          {userType && (
            <form onSubmit={handleLogin} className="space-y-5 animate-slideInUp">
              {/* Student Login Form */}
              {userType === 'student' && (
                <>
                  {/* Semester */}
                  <div>
                    <label className={`block text-sm font-semibold mb-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      {t.semester}
                    </label>
                    <select
                      value={semester}
                      onChange={(e) => setSemester(e.target.value)}
                      className={`w-full px-4 py-2.5 rounded-lg border transition-all ${
                        isDarkMode
                          ? 'bg-slate-700 border-slate-600 text-white focus:border-blue-500'
                          : 'bg-white border-gray-300 text-gray-900 focus:border-blue-500'
                      } focus:outline-none`}
                    >
                      {[1, 2, 3, 4, 5, 6, 7].map(s => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>

                  {/* Shift */}
                  <div>
                    <label className={`block text-sm font-semibold mb-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      {t.shift}
                    </label>
                    <select
                      value={shift}
                      onChange={(e) => setShift(e.target.value)}
                      className={`w-full px-4 py-2.5 rounded-lg border transition-all ${
                        isDarkMode
                          ? 'bg-slate-700 border-slate-600 text-white focus:border-blue-500'
                          : 'bg-white border-gray-300 text-gray-900 focus:border-blue-500'
                      } focus:outline-none`}
                    >
                      <option value="1">Shift 1 (Morning)</option>
                      <option value="2">Shift 2 (Afternoon)</option>
                    </select>
                  </div>

                  {/* Roll Number */}
                  <div>
                    <label className={`block text-sm font-semibold mb-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      {t.rollNumber}
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., 747155"
                      value={rollNumber}
                      onChange={(e) => setRollNumber(e.target.value)}
                      className={`w-full px-4 py-2.5 rounded-lg border transition-all ${
                        isDarkMode
                          ? 'bg-slate-700 border-slate-600 text-white placeholder-gray-500 focus:border-blue-500'
                          : 'bg-white border-gray-300 text-gray-900 placeholder-gray-400 focus:border-blue-500'
                      } focus:outline-none`}
                    />
                  </div>
                </>
              )}

              {/* Teacher Password */}
              {userType === 'teacher' && (
                <div>
                  <label className={`block text-sm font-semibold mb-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    {t.password}
                  </label>
                  <input
                    type="password"
                    placeholder="Enter teacher password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={`w-full px-4 py-2.5 rounded-lg border transition-all ${
                      isDarkMode
                        ? 'bg-slate-700 border-slate-600 text-white placeholder-gray-500 focus:border-indigo-500'
                        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-400 focus:border-indigo-500'
                    } focus:outline-none`}
                  />
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                className={`w-full py-3 rounded-lg font-bold text-white transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 ${
                  userType === 'student'
                    ? 'bg-gradient-to-r from-blue-600 to-blue-700 hover:shadow-lg hover:shadow-blue-500/50'
                    : 'bg-gradient-to-r from-indigo-600 to-indigo-700 hover:shadow-lg hover:shadow-indigo-500/50'
                }`}
              >
                <Zap className="w-5 h-5" />
                {t.login}
              </button>
            </form>
          )}

          {/* Demo Credentials */}
          {!userType && (
            <div className={`mt-6 p-4 rounded-lg text-sm ${isDarkMode ? 'bg-slate-700/50 text-gray-300' : 'bg-blue-50 text-blue-800'}`}>
              <p className="font-semibold mb-2">📌 Demo Credentials:</p>
              <p className="mb-1"><strong>Student:</strong> Roll 747155 (Semester 7, Shift 1)</p>
              <p><strong>Teacher:</strong> Password: teacher123</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  // ============== DASHBOARD COMPONENT ==============
  const Dashboard = () => (
    <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-6 ${isDarkMode ? 'bg-slate-900' : 'bg-gray-50'}`}>
      {/* Stats Card */}
      {[
        { icon: BookOpen, label: 'Subjects', value: '7', color: 'blue' },
        { icon: BarChart3, label: 'GPA', value: currentUser?.gpa?.toFixed(2) || '3.42', color: 'green' },
        { icon: Award, label: 'Attendance', value: '87%', color: 'yellow' },
        { icon: CheckCircle, label: 'Assignments', value: '12/15', color: 'indigo' }
      ].map((stat, i) => (
        <div key={i} className={`rounded-xl p-6 transition-all hover:scale-105 ${isDarkMode ? 'bg-slate-800 border border-slate-700' : 'bg-white border border-gray-200'} shadow-lg hover:shadow-xl`}>
          <stat.icon className={`w-8 h-8 mb-3 text-${stat.color}-500`} />
          <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>{stat.label}</p>
          <p className={`text-3xl font-bold mt-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{stat.value}</p>
        </div>
      ))}
    </div>
  );

  // ============== MAIN RENDER ==============
  if (!isLoggedIn) {
    return <LoginPage />;
  }

  return (
    <div className={`min-h-screen transition-all duration-500 ${isDarkMode ? 'bg-slate-900 text-white' : 'bg-gray-50 text-gray-900'}`}>
      {/* Header */}
      <header className={`${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'} border-b transition-all duration-300`}>
        <div className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden">
              {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
            <div>
              <h1 className="text-2xl font-bold flex items-center gap-2">
                <Zap className="w-6 h-6 text-blue-600" />
                {t.appName}
              </h1>
              <p className="text-xs text-gray-500">{t.subtitle}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Language Toggle */}
            <button
              onClick={() => setLanguage(language === 'en' ? 'bn' : 'en')}
              className={`px-3 py-2 rounded-lg flex items-center gap-2 transition-all ${isDarkMode ? 'bg-slate-700 hover:bg-slate-600' : 'bg-gray-200 hover:bg-gray-300'}`}
            >
              <Globe className="w-5 h-5" />
              <span className="text-sm font-semibold">{language.toUpperCase()}</span>
            </button>

            {/* Theme Toggle */}
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`px-3 py-2 rounded-lg transition-all ${isDarkMode ? 'bg-slate-700 hover:bg-slate-600' : 'bg-gray-200 hover:bg-gray-300'}`}
            >
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Logout */}
            <button
              onClick={() => { setIsLoggedIn(false); setCurrentUser(null); setUserType(null); setRollNumber(''); setPassword(''); }}
              className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg flex items-center gap-2 transition-all"
            >
              <LogOut className="w-5 h-5" />
              {t.logout}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto">
        {currentPage === 'dashboard' && <Dashboard />}
      </div>
    </div>
  );
};

export default ElectricalTechnologyPortal;
