import { Container, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <Container className="mt-4">
      <h1>Welcome to Peter's FakeStore</h1>
      <p>
        Browse products, view details, and test creating, editing, and deleting
        items using FakeStoreAPI.
      </p>
      <Button onClick={() => navigate("/products")}>Go to Products</Button>
    </Container>
  );
}

export default Home;
