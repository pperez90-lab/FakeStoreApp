import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { Container, Row, Col, Button, Spinner, Alert } from "react-bootstrap";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    axios
      .get(`https://fakestoreapi.com/products/${id}`)
      .then((res) => {
        setProduct(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load product.");
        setLoading(false);
      });
  }, [id]);

  const handleDelete = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?"
    );
    if (!confirmed) return;
    setDeleting(true);
    try {
      await axios.delete(`https://fakestoreapi.com/products/${id}`);
      setMessage("Product deleted (mock). You will be redirected.");
      setTimeout(() => navigate("/products"), 1000);
    } catch {
      setError("Failed to delete product.");
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <Container className="mt-4 text-center">
        <Spinner animation="border" />
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="mt-4">
        <Alert variant="danger">{error}</Alert>
      </Container>
    );
  }

  return (
    <Container className="mt-4">
      {message && <Alert variant="success">{message}</Alert>}
      <Row>
        <Col md={4}>
          <img
            src={product.image}
            alt={product.title}
            style={{ width: "100%", objectFit: "contain", maxHeight: "300px" }}
          />
        </Col>
        <Col md={8}>
          <h2>{product.title}</h2>
          <p>{product.description}</p>
          <p>
            <strong>Category:</strong> {product.category}
          </p>
          <h4>${product.price}</h4>
          <div className="mt-3 d-flex gap-2">
            <Button
              variant="success"
              onClick={() => alert("Added to cart (frontend only)")}
            >
              Add to Cart
            </Button>
            <Button
              as={Link}
              to={`/edit-product/${product.id}`}
              variant="warning"
            >
              Edit
            </Button>
            <Button variant="danger" onClick={handleDelete} disabled={deleting}>
              {deleting ? "Deleting..." : "Delete"}
            </Button>
          </div>
        </Col>
      </Row>
      <p className="mt-3 text-muted">
        Note: FakeStoreAPI is a testing API. Delete requests appear successful,
        but the real data does not change permanently.
      </p>
    </Container>
  );
}

export default ProductDetails;
