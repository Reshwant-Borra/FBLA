/**
 * Header Component
 * Application header with logo and navigation
 */

import Navigation from './Navigation';
import styles from '../styles/App.module.css';

/**
 * Header component
 * Displays the application header with logo and navigation menu
 */
export default function Header() {
  return (
    <header className={styles.header} role="banner">
      <div className={styles.headerContent}>
        <h1 className={styles.logo}>Byte-Sized Business Boost</h1>
        <Navigation />
      </div>
    </header>
  );
}


