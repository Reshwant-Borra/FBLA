/**
 * Main App Component
 * Sets up routing and application structure
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import BusinessDetailPage from './pages/BusinessDetailPage';
import FavoritesPage from './pages/FavoritesPage';
import ReportsPage from './pages/ReportsPage';
import { storageService } from './services/storageService';
import styles from './styles/App.module.css';

/**
 * App component
 * Main application component with routing setup
 */
function App() {
  const [isLoading, setIsLoading] = useState(true);

  // Initialize data on component mount
  useEffect(() => {
    const initializeApp = async () => {
      try {
        await storageService.initializeData();
      } catch (error) {
        console.error('Failed to initialize app:', error);
      } finally {
        setIsLoading(false);
      }
    };

    initializeApp();
  }, []);

  return (
    <Router>
      <div className={styles.app}>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className={styles.main} tabIndex={-1}>
          {isLoading ? (
            <div className={styles.loading}>Loading...</div>
          ) : (
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/business/:id" element={<BusinessDetailPage />} />
              <Route path="/favorites" element={<FavoritesPage />} />
              <Route path="/reports" element={<ReportsPage />} />
            </Routes>
          )}
        </main>
      </div>
    </Router>
  );
}

export default App;
