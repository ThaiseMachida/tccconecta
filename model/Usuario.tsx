// src/model/Usuario.ts
import { firestore } from "../firebase";

export class Usuario {
  public id: string;
  public nome: string;
  public email: string;
  public senha: string;
  public tipo: "cliente" | "artesa";
  public status?: "pendente" | "aprovado" | "rejeitado";
  public pix?: string | null;
  public foto?: string | null;
  public criadoEm?: number;
  public nivel: number;

  constructor(obj?: Partial<Usuario>) {
    if (obj) {
      this.id = obj.id || firestore.collection("Usuarios").doc().id;
      this.nome = obj.nome || "";
      this.email = obj.email || "";
      this.senha = obj.senha || "";
      this.tipo = obj.tipo || "cliente";
      this.status = obj.status || (this.tipo === "artesa" ? "pendente" : undefined);
      this.pix = obj.pix || null;
      this.foto = obj.foto || null;
      this.criadoEm = obj.criadoEm || Date.now();
      this.nivel = obj.nivel || null;
    }
  }

  toFirestore() {
    return {
      id: this.id,
      nome: this.nome,
      email: this.email,
      senha: this.senha,
      tipo: this.tipo,
      status: this.status,
      pix: this.pix,
      foto: this.foto,
      criadoEm: this.criadoEm,
      nivel: this.nivel
    };
  }

  // Método que salva automaticamente no Firestore
  async salvar() {
    try {
      await firestore.collection("Usuarios").doc(this.id).set(this.toFirestore());
      return true;
    } catch (error) {
      console.error("Erro ao salvar usuário:", error);
      throw error;
    }
  }
}
