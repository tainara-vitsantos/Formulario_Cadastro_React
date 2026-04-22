import React from "react";
import "./Form.css";
import Button from "./Button";

const Form = () => {

  const [form, setForm] = React.useState({
    nome: "",
    sobrenome: "",
    email: "",
    idade: "",
    telefone: "",
    pais: "",
    bio: "",
    role: "admin",
    senha: "",
    termos: false
  });

  const [erro, setErro] = React.useState("");
  const [sucesso, setSucesso] = React.useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // validações
    if (!form.nome) {
      setErro("Nome é obrigatório");
      return;
    }

    if (!form.email) {
      setErro("Email é obrigatório");
      return;
    }

    if (form.senha.length < 6) {
      setErro("Senha precisa ter no mínimo 6 caracteres");
      return;
    }

    if (!form.termos) {
      setErro("Você precisa aceitar os termos");
      return;
    }

    setErro("");
    setSucesso("Cadastro realizado com sucesso!");

    console.log(form);

    // limpar
    setForm({
      nome: "",
      sobrenome: "",
      email: "",
      idade: "",
      telefone: "",
      pais: "",
      bio: "",
      role: "admin",
      senha: "",
      termos: false
    });
  };

  return (
    <form onSubmit={handleSubmit}>

      <input name="nome" placeholder="Nome" value={form.nome} onChange={handleChange} />
      <input name="sobrenome" placeholder="Sobrenome" value={form.sobrenome} onChange={handleChange} />
      <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
      <input name="idade" placeholder="Idade" value={form.idade} onChange={handleChange} />
      <input name="telefone" placeholder="Telefone" value={form.telefone} onChange={handleChange} />
      <input name="pais" placeholder="País" value={form.pais} onChange={handleChange} />

      <textarea name="bio" placeholder="Bio" value={form.bio} onChange={handleChange}></textarea>

      <select name="role" value={form.role} onChange={handleChange}>
        <option value="admin">Admin</option>
        <option value="editor">Editor</option>
        <option value="viewer">Viewer</option>
      </select>

      <input type="password" name="senha" placeholder="Senha" value={form.senha} onChange={handleChange} />

      <label>
        <input 
          type="checkbox" 
          name="termos" 
          checked={form.termos} 
          onChange={handleChange} 
        />
        Aceitar termos
      </label>

      {erro && <p style={{ color: "red" }}>{erro}</p>}
      {sucesso && <p style={{ color: "green" }}>{sucesso}</p>}

      <Button text="Cadastrar" disabled={!form.termos} />

    </form>
  );
};

export default Form;