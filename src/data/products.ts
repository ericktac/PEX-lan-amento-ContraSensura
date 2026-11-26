export interface Product {
  id: string;
  name: string;
  price: string;
  sizes: string[];
  colors: string[];
  images: string[];
  preorderUrl: string;
}

export const products: Product[] = [
  {
    id: "produto-01",
    name: "Calça Feminina Color Denim Flare",
    price: "R$399,90",
    sizes: ["34", "36", "38", "40", "42", "44"],
    colors: ["Jeans"],
    images: [
      "Imagens/Calça Feminina Color Denim Flare - Contra Sensura/90_cala_feminina_color_denim_flare_contra_sensura_1_20261117161316_78d9c175f989.webp",
      "Imagens/Calça Feminina Color Denim Flare - Contra Sensura/90_cala_feminina_color_denim_flare_contra_sensura_2_20261117161316_e5962f1016b7.webp",
      "Imagens/Calça Feminina Color Denim Flare - Contra Sensura/90_cala_feminina_color_denim_flare_contra_sensura_3_20261117161316_6211cbcbe459.webp"
    ],
    preorderUrl: "https://www.contrasensura.com.br/calca-feminina/calca-feminina-color-denim-flare-contra-sensura-8617?variant_id=63791"
  },
  {
    id: "produto-02",
    name: "Calça Feminina Reta Elástico Cós Traseiro",
    price: "R$ 759,90 ou R$ 721,91 à vista com desconto",
    sizes: ["P", "M"],
    colors: ["Verde Militar", "Vermelho"],
    images: [
      "Imagens/Calça Feminina Reta Elástico Cós Traseiro - Contra Sensura/90_cala_feminina_reta_elstico_cs_traseiro_contra_se_1_20261118100601_faa6ebe75005.webp",
      "Imagens/Calça Feminina Reta Elástico Cós Traseiro - Contra Sensura/90_cala_feminina_reta_elstico_cs_traseiro_contra_se_2_20261118100601_f99df4fccc89.webp",
      "Imagens/Calça Feminina Reta Elástico Cós Traseiro - Contra Sensura/90_cala_feminina_reta_elstico_cs_traseiro_contra_se_3_20261118100601_fa03b07d93f8.webp"
    ],
    preorderUrl: "https://www.contrasensura.com.br/calca-feminina/calca-feminina-reta-elastico-cos-traseiro-contra-sensura"
  },
  {
    id: "produto-03",
    name: "Calça Jeans Feminina Barrel",
    price: "R$ 449,90 ou R$ 427,41 à vista com desconto",
    sizes: ["34", "36", "38", "40"],
    colors: ["Jeans"],
    images: [
      "Imagens/Calça Jeans Feminina Barrel - Contra Sensura/90_cala_jeans_feminina_barrel_contra_sensura_1_20260930171545_e20bd5f14bc3.webp",
      "Imagens/Calça Jeans Feminina Barrel - Contra Sensura/90_cala_jeans_feminina_barrel_contra_sensura_2_20260930171545_22da9da04d1c.webp",
      "Imagens/Calça Jeans Feminina Barrel - Contra Sensura/90_cala_jeans_feminina_barrel_contra_sensura_3_20260930171545_5f31ca0ffb55.webp"
    ],
    preorderUrl: "https://www.contrasensura.com.br/calca-feminina/calca-jeans-feminina-barrel-contra-sensura?variant_id=62135"
  },
  {
    id: "produto-04",
    name: "Camisa Feminina Alfaiataria Linho",
    price: "R$ 679,90 ou R$ 645,91 à vista com desconto",
    sizes: ["P", "M", "G"],
    colors: ["Azul", "Branco", "Vinho", "Rosa", "Marrom"],
    images: [
      "Imagens/Camisa Feminina Alfaiataria Linho - Contra Sensura/90_camisa_feminina_alfaiataria_linho_contra_sensura_1_20261118111256_b9a56fc1af7f.webp",
      "Imagens/Camisa Feminina Alfaiataria Linho - Contra Sensura/90_camisa_feminina_alfaiataria_linho_contra_sensura_2_20261118111256_63da68bc4e22.webp",
      "Imagens/Camisa Feminina Alfaiataria Linho - Contra Sensura/90_camisa_feminina_alfaiataria_linho_contra_sensura_3_20261118111256_b4db3c94d07a.webp"
    ],
    preorderUrl: "https://www.contrasensura.com.br/blusa-e-camisa/camisa-feminina-alfaiataria-linho-contra-sensura"
  },
  {
    id: "produto-05",
    name: "Camisa Feminina Bata Aplicação Listrada",
    price: "R$ 469,90 ou R$ 446,41 à vista com desconto",
    sizes: ["P", "M", "G"],
    colors: ["Azul", "Creme", "Rosa"],
    images: [
      "Imagens/Camisa Feminina Bata Aplicação Listrada - Contra Sensura/90_camisa_feminina_bata_aplicao_listrada_contra_sen_1_20261124170709_54390851a39f.webp",
      "Imagens/Camisa Feminina Bata Aplicação Listrada - Contra Sensura/90_camisa_feminina_bata_aplicao_listrada_contra_sen_2_20261124170709_7e7adb29d818.webp",
      "Imagens/Camisa Feminina Bata Aplicação Listrada - Contra Sensura/90_camisa_feminina_bata_aplicao_listrada_contra_sen_3_20261124170709_44e980e9e267.webp"
    ],
    preorderUrl: "https://www.contrasensura.com.br/blusa-e-camisa/camisa-feminina-bata-aplicacao-listrada-contra-sensura"
  },
  {
    id: "produto-06",
    name: "Jaqueta Feminina Denim Color Bolso Frontal",
    price: "R$ 469,90 ou R$ 446,41 à vista com desconto",
    sizes: ["34", "36", "38", "40", "42", "44"],
    colors: ["Off white"],
    images: [
      "Imagens/Jaqueta Feminina Denim Color Bolso Frontal - Contra Sensura/90_jaqueta_feminina_denim_color_bolso_frontal_contr_1_20261118095541_7ad0172fa099.webp",
      "Imagens/Jaqueta Feminina Denim Color Bolso Frontal - Contra Sensura/90_jaqueta_feminina_denim_color_bolso_frontal_contr_2_20261118095541_ef24728e4472.webp",
      "Imagens/Jaqueta Feminina Denim Color Bolso Frontal - Contra Sensura/90_jaqueta_feminina_denim_color_bolso_frontal_contr_3_20261118095541_6c6a8f337d25.webp"
    ],
    preorderUrl: "https://www.contrasensura.com.br/jaqueta/jaqueta-feminina-denim-color-bolso-frontal-contra-sensura?variant_id=64289"
  },
  {
    id: "produto-07",
    name: "Macacão Feminino Cavado Barrel",
    price: "R$ 889,90 ou R$ 845,41 à vista com desconto",
    sizes: ["P", "M", "G"],
    colors: ["Verde Militar", "Off white"],
    images: [
      "Imagens/Macacão Feminino Cavado Barrel - Contra Sensura/90_macaco_feminino_cavado_barrel_contra_sensura_1_20261117164328_7d951274b248.webp",
      "Imagens/Macacão Feminino Cavado Barrel - Contra Sensura/90_macaco_feminino_cavado_barrel_contra_sensura_2_20261117164328_13ac728cfeec.webp",
      "Imagens/Macacão Feminino Cavado Barrel - Contra Sensura/90_macaco_feminino_cavado_barrel_contra_sensura_3_20261117164328_22756c71bf8c.webp"
    ],
    preorderUrl: "https://www.contrasensura.com.br/macacao-feminino/macacao-feminino-cavado-barrel-contra-sensura"
  }
];
