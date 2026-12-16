import unittest
from unittest.mock import patch

from fastapi.testclient import TestClient
from pydantic import BaseModel

from app import app
from forms import form_from_model


class FormsTest(unittest.TestCase):
    def test_rendering_and_validation(self):
        with TestClient(app) as client:
            page = client.get("/")
            self.assertEqual(page.status_code, 200)
            self.assertIn('name="email"', page.text)
            invalid = client.post("/login", data={"email": "mal", "password": ""})
            self.assertEqual(invalid.status_code, 422)
            self.assertIn("invalid-feedback", invalid.text)
            valid = client.post("/login", data={"email": "a@example.com", "password": "secreto"})
            self.assertEqual(valid.status_code, 200)
            self.assertIn("Formulario válido", valid.text)
            self.assertNotIn("secreto", valid.text)

    def test_unsupported_type_is_rejected(self):
        class Other(BaseModel):
            number: int

        with self.assertRaises(TypeError):
            form_from_model(Other)

    def test_backend_down_returns_503(self):
        with patch.dict("os.environ", {"BACKEND_URL": "http://127.0.0.1:1"}):
            with TestClient(app) as client:
                self.assertEqual(client.get("/backend-info").status_code, 503)


if __name__ == "__main__":
    unittest.main()
