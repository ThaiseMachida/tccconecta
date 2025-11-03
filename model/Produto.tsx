export class Produto {
  public id: string;
  public nome: string;
  public descricao: string;
  public detalhes: string;
  public sugestaoUso: string;
  public categoria: string; // bordado, crochê, tricô, corte e costura
  public valor: string;
  public imagem: string | null;
  public idartesa: string;

  constructor(obj?: Partial<Produto>) {
    if (obj) {
      this.id = obj.id!;
      this.nome = obj.nome!;
      this.descricao = obj.descricao!;
      this.detalhes = obj.detalhes!;
      this.sugestaoUso = obj.sugestaoUso!;
      this.categoria = obj.categoria!;
      this.valor = obj.valor!;
      this.imagem = obj.imagem || null;
      this.idartesa = obj.idartesa!;
    }
  }

  toFirestore() {
    return {
      id: this.id,
      nome: this.nome,
      descricao: this.descricao,
      detalhes: this.detalhes,
      sugestaoUso: this.sugestaoUso,
      categoria: this.categoria,
      valor: this.valor,
      imagem: this.imagem,
      idartesa: this.idartesa,
    };
  }
}
