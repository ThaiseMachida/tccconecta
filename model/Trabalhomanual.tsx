export class TrabalhoManual {
  public id: string;
  public uid: string; // 🔑 para identificar a artesã
  public nome: string;
  public descricao: string;
  public categoria: string; // bordado, croche, trico, corteECostura
  public imagem?: string | null;

  constructor(obj?: Partial<TrabalhoManual>) {
    if (obj) {
      this.id = obj.id!;
      this.uid = obj.uid!; // 🔑 precisa vir do usuário logado
      this.nome = obj.nome!;
      this.descricao = obj.descricao!;
      this.categoria = obj.categoria!;
      this.imagem = obj.imagem || null;
    }
  }

  toFirestore() {
    return {
      id: this.id,
      uid: this.uid, // 🔑 salva no Firestore
      nome: this.nome,
      descricao: this.descricao,
      categoria: this.categoria,
      imagem: this.imagem || null,
    };
  }
}
