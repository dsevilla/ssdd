"""Comprobaciones del formulario de ejemplo y sus rutas."""

import unittest
from unittest.mock import patch

from fastapi.testclient import TestClient
from pydantic import BaseModel
from starlette.datastructures import FormData

from app import app
from forms import FormFactory, LoginForm, LoginValidation


class FormsTest(unittest.TestCase):
    """Comprueba la validación y el comportamiento visible de la maqueta."""

    def test_login_validation_result(self) -> None:
        """El resultado distingue peticiones válidas de errores por campo."""
        valid: LoginValidation = LoginValidation.from_form(
            LoginForm(FormData({"email": "a@example.com", "password": "secreto"}))
        )
        self.assertTrue(valid.is_valid)
        self.assertIsNotNone(valid.request)
        self.assertEqual(valid.errors, {})

        invalid: LoginValidation = LoginValidation.from_form(
            LoginForm(FormData({"email": "mal", "password": ""}))
        )
        self.assertFalse(invalid.is_valid)
        self.assertIsNone(invalid.request)
        self.assertIn("email", invalid.errors)
        self.assertIn("password", invalid.errors)

    def test_rendering_and_validation(self) -> None:
        """Las páginas muestran los errores y no devuelven la contraseña."""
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

    def test_unsupported_type_is_rejected(self) -> None:
        """La fábrica rechaza modelos con tipos que no puede representar."""
        class Other(BaseModel):
            """Modelo con un tipo deliberadamente no admitido."""
            number: int

        with self.assertRaises(TypeError):
            FormFactory.from_model(Other)

    def test_backend_down_returns_503(self) -> None:
        """La ruta informa con 503 cuando el backend no está disponible."""
        with patch.dict("os.environ", {"BACKEND_URL": "http://127.0.0.1:1"}):
            with TestClient(app) as client:
                self.assertEqual(client.get("/backend-info").status_code, 503)


if __name__ == "__main__":
    unittest.main()
