
import styles from "./Navigation.module.css";

const Navigation = () => {
  console.log(styles);
  return (
   <nav className={`${styles.navigation}`}>
    <div className="logo">
        <img src="/images/Frame.png " alt="Frame-logo" />
    </div>
    <ul>
        <li>Home</li>
        <li>ABOUT</li>
        <li>CONTACT</li>
    </ul>
   </nav>
  )
}

export default Navigation;
