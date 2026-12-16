"""Ejemplo acotado: Pydantic define el contrato y WTForms dibuja los campos."""

from pydantic import BaseModel, ConfigDict, EmailStr, Field, ValidationError
from wtforms import Form, PasswordField, StringField


class LoginData(BaseModel):
    model_config = ConfigDict(extra="forbid")

    email: EmailStr = Field(title="Correo electrónico")
    password: str = Field(min_length=1, title="Contraseña", repr=False,
                          json_schema_extra={"widget": "password"})


def form_from_model(model: type[BaseModel]) -> type[Form]:
    """Genera solo campos de texto; falla explícitamente ante tipos no soportados.

    Pydantic realiza toda la validación. No se convierten sus validadores a WTForms.
    """
    fields = {}
    for name, field in model.model_fields.items():
        if field.annotation not in (str, EmailStr):
            raise TypeError(f"Tipo de formulario no soportado: {name}")
        widget = (field.json_schema_extra or {}).get("widget")
        if widget not in (None, "password"):
            raise ValueError(f"Widget no soportado: {widget}")
        field_class = PasswordField if widget == "password" else StringField
        attributes = {"type": "email"} if field.annotation is EmailStr else {}
        fields[name] = field_class(field.title or name, render_kw=attributes)
    return type(f"{model.__name__}Form", (Form,), fields)


LoginForm = form_from_model(LoginData)


def validate_login(form: Form) -> tuple[LoginData | None, dict[str, list[str]]]:
    try:
        return LoginData.model_validate(form.data), {}
    except ValidationError as exc:
        errors: dict[str, list[str]] = {}
        for error in exc.errors():
            name = str(error["loc"][0]) if error["loc"] else "form"
            errors.setdefault(name, []).append(error["msg"])
        return None, errors
