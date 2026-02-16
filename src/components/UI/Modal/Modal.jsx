import styles from "./styles.module.css";
import { Container } from "../../layout";

const Modal = ({ children, showModal, onClick }) => {
  if (!showModal) {
    return null;
  }
  return (
    <>
      <div className={styles.modal} onClick={onClick}></div>
      <Container
        variant="secondary"
        style={{
          width: "400px",
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          backgroundColor: "#fff",
          zIndex: "2",
          marginTop: 0,
        }}
      >
        {children}
      </Container>
    </>
  );
};
export default Modal;
