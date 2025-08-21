import styles from "./Appname.module.css";
const Appname = ({ fooditems }) => {
  return (
    <>
      <h1 className={styles["heading"]}>Healthy Food </h1>
      <h2>The number of food is:{fooditems.length}</h2>
    </>
  );
};

export default Appname;
