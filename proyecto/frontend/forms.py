"""Ejemplo acotado: Pydantic define el contrato y WTForms dibuja los campos."""

from dataclasses import dataclass

from pydantic import BaseModel, ConfigDict, EmailStr, Field, ValidationError
from wtforms import Form, PasswordField, StringField
from wtforms.fields import Field as WTField
from wtforms.fields.core import UnboundField


class LoginRequest(BaseModel):
    """Datos válidos del ejemplo de login; no representan una sesión."""

    model_config = ConfigDict(extra="forbid")

    email: EmailStr = Field(title="Correo electrónico")
    password: str = Field(min_length=1, title="Contraseña", repr=False,
                          json_schema_extra={"widget": "password"})


class FormFactory:
    """Construye formularios WTForms a partir de modelos compatibles."""

    @staticmethod
    def from_model(model: type[BaseModel]) -> type[Form]:
        """Genera campos de texto sin traducir los validadores de Pydantic.

        Rechaza tipos de campo, metadatos o widgets que no sabe representar.
        """
        fields: dict[str, UnboundField[WTField]] = {}
        for name, field in model.model_fields.items():
            if field.annotation not in (str, EmailStr):
                raise TypeError(f"Tipo de formulario no soportado: {name}")
            extra = field.json_schema_extra
            if extra is not None and not isinstance(extra, dict):
                raise TypeError(f"Metadatos de formulario no soportados: {name}")
            widget: object = (extra or {}).get("widget")
            if widget not in (None, "password"):
                raise ValueError(f"Widget no soportado: {widget}")
            field_class = PasswordField if widget == "password" else StringField
            attributes: dict[str, str] = {"type": "email"} if field.annotation is EmailStr else {}
            fields[name] = UnboundField(
                field_class, field.title or name, render_kw=attributes
            )
        return type(f"{model.__name__}Form", (Form,), fields)


LoginForm: type[Form] = FormFactory.from_model(LoginRequest)


@dataclass(frozen=True)
class LoginValidation:
    """Resultado de validar: petición válida o errores agrupados por campo."""

    request: LoginRequest | None
    errors: dict[str, list[str]]

    @property
    def is_valid(self) -> bool:
        """Indica si se ha construido una petición válida."""
        return self.request is not None

    @classmethod
    def from_form(cls, form: Form) -> "LoginValidation":
        """Valida los datos del formulario y conserva los errores por campo."""
        try:
            return cls(request=LoginRequest.model_validate(form.data), errors={})
        except ValidationError as exc:
            errors: dict[str, list[str]] = {}
            for error in exc.errors():
                name: str = str(error["loc"][0]) if error["loc"] else "form"
                errors.setdefault(name, []).append(error["msg"])
            return cls(request=None, errors=errors)
