import "dotenv/config";
import express from "express";
import cors from "cors";
import { handleDemo } from "./routes/demo";
import {
  professorQueries,
  projetoPesquisaQueries,
  projetoExtensaoQueries,
  materiaQueries,
  materiaProfessorQueries,
} from "./database";

export function createServer() {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Example API routes
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "ping";
    res.json({ message: ping });
  });

  app.get("/api/demo", handleDemo);

  // Professor endpoints
  app.get("/api/professores", (_req, res) => {
    try {
      const professors = professorQueries.getAll.all();
      res.json(professors);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch professors" });
    }
  });

  app.post("/api/professores", (req, res) => {
    try {
      const { nome, email, senha, curso } = req.body;
      if (!nome || !email || !senha || !curso) {
        return res.status(400).json({ error: "Missing required fields" });
      }
      const result = professorQueries.create.run(nome, email, senha, curso);
      res.status(201).json({ id: result.lastInsertRowid, nome, email, senha, curso });
    } catch (error) {
      res.status(500).json({ error: "Failed to create professor" });
    }
  });

  app.get("/api/professores/:id", (req, res) => {
    try {
      const professor = professorQueries.getById.get(parseInt(req.params.id));
      if (!professor) {
        return res.status(404).json({ error: "Professor not found" });
      }
      res.json(professor);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch professor" });
    }
  });

  app.put("/api/professores/:id", (req, res) => {
    try {
      const { nome, email, senha, curso } = req.body;
      professorQueries.update.run(nome, email, senha, curso, parseInt(req.params.id));
      res.json({ id: parseInt(req.params.id), nome, email, senha, curso });
    } catch (error) {
      res.status(500).json({ error: "Failed to update professor" });
    }
  });

  app.delete("/api/professores/:id", (req, res) => {
    try {
      const professor = professorQueries.getById.get(parseInt(req.params.id));
      if (!professor) {
        return res.status(404).json({ error: "Professor not found" });
      }
      professorQueries.delete.run(parseInt(req.params.id));
      res.json(professor);
    } catch (error) {
      res.status(500).json({ error: "Failed to delete professor" });
    }
  });

  // Projeto Pesquisa endpoints
  app.get("/api/projetos-pesquisa", (_req, res) => {
    try {
      const projetos = projetoPesquisaQueries.getAll.all();
      res.json(projetos);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch research projects" });
    }
  });

  app.post("/api/projetos-pesquisa", (req, res) => {
    try {
      const { titulo, areaTemática, descricao, momentoOcorre, problemaPesquisa, metodologia, resultadosEsperados, imagem, professorCoordenadorId } = req.body;
      const result = projetoPesquisaQueries.create.run(
        titulo, areaTemática, descricao, momentoOcorre, problemaPesquisa, metodologia, resultadosEsperados, imagem, professorCoordenadorId
      );
      res.status(201).json({ id: result.lastInsertRowid, ...req.body });
    } catch (error) {
      res.status(500).json({ error: "Failed to create research project" });
    }
  });

  app.get("/api/projetos-pesquisa/:id", (req, res) => {
    try {
      const projeto = projetoPesquisaQueries.getById.get(parseInt(req.params.id));
      if (!projeto) {
        return res.status(404).json({ error: "Projeto de pesquisa not found" });
      }
      res.json(projeto);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch research project" });
    }
  });

  app.put("/api/projetos-pesquisa/:id", (req, res) => {
    try {
      const { titulo, areaTemática, descricao, momentoOcorre, problemaPesquisa, metodologia, resultadosEsperados, imagem } = req.body;
      projetoPesquisaQueries.update.run(
        titulo, areaTemática, descricao, momentoOcorre, problemaPesquisa, metodologia, resultadosEsperados, imagem, parseInt(req.params.id)
      );
      res.json({ id: parseInt(req.params.id), ...req.body });
    } catch (error) {
      res.status(500).json({ error: "Failed to update research project" });
    }
  });

  app.delete("/api/projetos-pesquisa/:id", (req, res) => {
    try {
      const projeto = projetoPesquisaQueries.getById.get(parseInt(req.params.id));
      if (!projeto) {
        return res.status(404).json({ error: "Projeto de pesquisa not found" });
      }
      projetoPesquisaQueries.delete.run(parseInt(req.params.id));
      res.json(projeto);
    } catch (error) {
      res.status(500).json({ error: "Failed to delete research project" });
    }
  });

  // Projeto Extensão endpoints
  app.get("/api/projetos-extensao", (_req, res) => {
    try {
      const projetos = projetoExtensaoQueries.getAll.all();
      res.json(projetos);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch extension projects" });
    }
  });

  app.post("/api/projetos-extensao", (req, res) => {
    try {
      const { titulo, areaTemática, descricao, momentoOcorre, tipoPessoasProcuram, comunidadeEnvolvida, imagem, professorCoordenadorId } = req.body;
      const result = projetoExtensaoQueries.create.run(
        titulo, areaTemática, descricao, momentoOcorre, tipoPessoasProcuram, comunidadeEnvolvida, imagem, professorCoordenadorId
      );
      res.status(201).json({ id: result.lastInsertRowid, ...req.body });
    } catch (error) {
      res.status(500).json({ error: "Failed to create extension project" });
    }
  });

  app.get("/api/projetos-extensao/:id", (req, res) => {
    try {
      const projeto = projetoExtensaoQueries.getById.get(parseInt(req.params.id));
      if (!projeto) {
        return res.status(404).json({ error: "Projeto de extensão not found" });
      }
      res.json(projeto);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch extension project" });
    }
  });

  app.put("/api/projetos-extensao/:id", (req, res) => {
    try {
      const { titulo, areaTemática, descricao, momentoOcorre, tipoPessoasProcuram, comunidadeEnvolvida, imagem } = req.body;
      projetoExtensaoQueries.update.run(
        titulo, areaTemática, descricao, momentoOcorre, tipoPessoasProcuram, comunidadeEnvolvida, imagem, parseInt(req.params.id)
      );
      res.json({ id: parseInt(req.params.id), ...req.body });
    } catch (error) {
      res.status(500).json({ error: "Failed to update extension project" });
    }
  });

  app.delete("/api/projetos-extensao/:id", (req, res) => {
    try {
      const projeto = projetoExtensaoQueries.getById.get(parseInt(req.params.id));
      if (!projeto) {
        return res.status(404).json({ error: "Projeto de extensão not found" });
      }
      projetoExtensaoQueries.delete.run(parseInt(req.params.id));
      res.json(projeto);
    } catch (error) {
      res.status(500).json({ error: "Failed to delete extension project" });
    }
  });

  // Materia endpoints
  app.get("/api/materias", (_req, res) => {
    try {
      const materias = materiaQueries.getAll.all();
      res.json(materias);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch subjects" });
    }
  });

  app.post("/api/materias", (req, res) => {
    try {
      const { nome, descricao } = req.body;
      const result = materiaQueries.create.run(nome, descricao);
      res.status(201).json({ id: result.lastInsertRowid, nome, descricao });
    } catch (error) {
      res.status(500).json({ error: "Failed to create subject" });
    }
  });

  app.get("/api/materias/:id", (req, res) => {
    try {
      const materia = materiaQueries.getById.get(parseInt(req.params.id));
      if (!materia) {
        return res.status(404).json({ error: "Materia not found" });
      }
      res.json(materia);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch subject" });
    }
  });

  app.put("/api/materias/:id", (req, res) => {
    try {
      const { nome, descricao } = req.body;
      materiaQueries.update.run(nome, descricao, parseInt(req.params.id));
      res.json({ id: parseInt(req.params.id), nome, descricao });
    } catch (error) {
      res.status(500).json({ error: "Failed to update subject" });
    }
  });

  app.delete("/api/materias/:id", (req, res) => {
    try {
      const materia = materiaQueries.getById.get(parseInt(req.params.id));
      if (!materia) {
        return res.status(404).json({ error: "Materia not found" });
      }
      materiaQueries.delete.run(parseInt(req.params.id));
      res.json(materia);
    } catch (error) {
      res.status(500).json({ error: "Failed to delete subject" });
    }
  });

  return app;
}
