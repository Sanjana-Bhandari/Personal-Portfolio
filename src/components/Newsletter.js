import { useState } from "react";
import { Alert, Row, Col } from "react-bootstrap";

export const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");
  const [message, setMessage] = useState("");

  const clearFields = () => {
    setEmail("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || email.indexOf("@") === -1) {
      setStatus("error");
      setMessage("Please enter a valid email address.");
      return;
    }

    setStatus("sending");
    setMessage("Subscribing...");

    try {
      const response = await fetch(
        "https://personal-portfolio-r2t9.onrender.com/api/newsletter",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email }),
        }
      );

      const result = await response.json();

      if (response.ok) {
        setStatus("success");
        setMessage(result.message || "Subscribed successfully!");
        clearFields();
      } else {
        setStatus("error");
        setMessage(result.message || "Something went wrong.");
      }
    } catch (error) {
      setStatus("error");
      setMessage("Server error. Please try again later.");
    }
  };

  return (
    <Col lg={12}>
      <div className="newsletter-bx">
        <Row className="align-items-center g-4">
          <Col xs={12} lg={6}>
            <span className="newsletter-badge">Stay Updated</span>
            <h3>
              Subscribe to my Newsletter <br />
              for latest MERN updates
            </h3>
            <p className="newsletter-subtext">
              Get new full-stack projects, tips, and web development updates
              straight to your inbox.
            </p>
          </Col>

          <Col xs={12} lg={6}>
            <form onSubmit={handleSubmit} className="newsletter-form-row">
              <input
                type="email"
                className="newsletter-email-input"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button
                type="submit"
                className="newsletter-submit-btn"
                disabled={status === "sending"}
              >
                {status === "sending" ? "Sending..." : "Submit"}
              </button>
            </form>

            {status === "error" && (
              <Alert variant="danger" className="newsletter-alert mt-3 mb-0">
                {message}
              </Alert>
            )}
            {status === "success" && (
              <Alert variant="success" className="newsletter-alert mt-3 mb-0">
                {message}
              </Alert>
            )}
          </Col>
        </Row>
      </div>
    </Col>
  );
};