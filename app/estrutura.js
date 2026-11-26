/* Estrutura única do guia (fase 2 da reorganização, 14/11/2026).
   Gerado a partir de padroes/mapeamento-fase1.md. Os ids antigos de subsecção e de ficha continuam válidos:
   este ficheiro só decide onde cada um aparece. Temas novos com subsecção antiga vão para o destino dessa subsecção;
   subsecções sem destino vão para «Outros temas» da categoria equivalente. */
var EST_CATS = [
{
"id": "essenciais",
"nome": "Essenciais",
"desc": "Prioridades, abrigo, fogo, orientação, sinais e organização do grupo.",
"subs": [
{
"id": "sc-essenciais-prioridades-e-preparacao",
"nome": "Prioridades e preparação",
"grupos": []
},
{
"id": "sc-essenciais-abrigo-roupa-e-dormir",
"nome": "Abrigo, roupa e dormir",
"grupos": []
},
{
"id": "sc-essenciais-fogo",
"nome": "Fogo",
"grupos": []
},
{
"id": "sc-essenciais-orientacao-e-ceu",
"nome": "Orientação e céu",
"grupos": []
},
{
"id": "sc-essenciais-sinalizacao",
"nome": "Sinalização",
"grupos": []
},
{
"id": "sc-essenciais-gestao-do-grupo",
"nome": "Gestão do grupo",
"grupos": []
},
{
"id": "sc-essenciais-documentos-dinheiro-e-folhas",
"nome": "Documentos, dinheiro e folhas",
"grupos": []
},
{
"id": "sc-essenciais-treino",
"nome": "Treino",
"grupos": []
}
]
},
{
"id": "saude",
"nome": "Saúde",
"desc": "Primeiros socorros, sintomas, doenças, higiene e medicina sem médico.",
"subs": [
{
"id": "sc-saude-primeiros-socorros",
"nome": "Primeiros socorros",
"grupos": [
{
"id": "sg-primeiros-socorros-respiracao-e-coracao",
"nome": "Respiração e coração"
},
{
"id": "sg-primeiros-socorros-hemorragias-e-feridas",
"nome": "Hemorragias e feridas"
},
{
"id": "sg-primeiros-socorros-queimaduras",
"nome": "Queimaduras"
},
{
"id": "sg-primeiros-socorros-ossos-e-articulacoes",
"nome": "Ossos e articulações"
},
{
"id": "sg-primeiros-socorros-consciencia-e-convulsoes",
"nome": "Consciência e convulsões"
},
{
"id": "sg-primeiros-socorros-intoxicacoes-picadas-e-mordeduras",
"nome": "Intoxicações, picadas e mordeduras"
},
{
"id": "sg-primeiros-socorros-olhos-nariz-e-ouvidos",
"nome": "Olhos, nariz e ouvidos"
},
{
"id": "sg-primeiros-socorros-calor-e-frio",
"nome": "Calor e frio"
},
{
"id": "sg-primeiros-socorros-kit-e-situacoes-especiais",
"nome": "Kit e situações especiais"
}
]
},
{
"id": "sc-saude-sinais-e-sintomas",
"nome": "Sinais e sintomas",
"grupos": []
},
{
"id": "sc-saude-doencas-e-infecoes",
"nome": "Doenças e infeções",
"grupos": []
},
{
"id": "sc-saude-pele-parasitas-e-incomodos",
"nome": "Pele, parasitas e incómodos",
"grupos": []
},
{
"id": "sc-saude-higiene-e-contagio",
"nome": "Higiene e contágio",
"grupos": []
},
{
"id": "sc-saude-medicina-sem-medico",
"nome": "Medicina sem médico",
"grupos": []
},
{
"id": "sc-saude-saude-mental",
"nome": "Saúde mental",
"grupos": []
}
]
},
{
"id": "agua",
"nome": "Água",
"desc": "Encontrar, tratar, guardar e racionar água.",
"subs": [
{
"id": "sc-agua-beber-e-racionar",
"nome": "Beber e racionar",
"grupos": []
},
{
"id": "sc-agua-encontrar-e-captar",
"nome": "Encontrar e captar",
"grupos": []
},
{
"id": "sc-agua-tratar-a-agua",
"nome": "Tratar a água",
"grupos": []
},
{
"id": "sc-agua-outras-bebidas",
"nome": "Outras bebidas",
"grupos": []
}
]
},
{
"id": "alimentacao",
"nome": "Alimentação",
"desc": "Segurança, recolha, frutas, caça e pesca, cozinhar, conservar e produzir.",
"subs": [
{
"id": "sc-alimentacao-regras-de-seguranca",
"nome": "Regras de segurança",
"grupos": []
},
{
"id": "sc-alimentacao-recolher-na-natureza",
"nome": "Recolher na natureza",
"grupos": []
},
{
"id": "sc-alimentacao-frutas",
"nome": "Frutas",
"grupos": []
},
{
"id": "sc-alimentacao-alimentos-calorias-e-plantio",
"nome": "Alimentos: calorias e plantio",
"grupos": []
},
{
"id": "sc-alimentacao-caca-e-pesca",
"nome": "Caça e pesca",
"grupos": [
{
"id": "sg-caca-e-pesca-caca",
"nome": "Caça"
},
{
"id": "sg-caca-e-pesca-peixe-e-marisco",
"nome": "Peixe e marisco"
},
{
"id": "sg-caca-e-pesca-armadilhas-e-pesca-sem-cana",
"nome": "Armadilhas e pesca sem cana"
}
]
},
{
"id": "sc-alimentacao-cozinhar",
"nome": "Cozinhar",
"grupos": []
},
{
"id": "sc-alimentacao-conservar",
"nome": "Conservar",
"grupos": [
{
"id": "sg-conservar-curar-salgar-e-fumar",
"nome": "Curar, salgar e fumar"
},
{
"id": "sg-conservar-enlatados",
"nome": "Enlatados"
},
{
"id": "sg-conservar-leite-e-ovos",
"nome": "Leite e ovos"
},
{
"id": "sg-conservar-sem-frigorifico",
"nome": "Sem frigorífico"
},
{
"id": "sg-conservar-ervas-secas",
"nome": "Ervas secas"
}
]
},
{
"id": "sc-alimentacao-produzir",
"nome": "Produzir",
"grupos": [
{
"id": "sg-produzir-horta-e-sementes",
"nome": "Horta e sementes"
},
{
"id": "sg-produzir-sal",
"nome": "Sal"
},
{
"id": "sg-produzir-sal-e-outros",
"nome": "Sal e outros"
}
]
}
]
},
{
"id": "casa",
"nome": "Casa e catástrofes",
"desc": "Operação em casa, frio, calor e apagão, catástrofes e radiação.",
"subs": [
{
"id": "sc-casa-operacao-em-casa",
"nome": "Operação em casa",
"grupos": []
},
{
"id": "sc-casa-frio-calor-e-apagao",
"nome": "Frio, calor e apagão",
"grupos": []
},
{
"id": "sc-casa-catastrofes",
"nome": "Catástrofes",
"grupos": [
{
"id": "sg-catastrofes-tempo-e-avisos",
"nome": "Tempo e avisos"
},
{
"id": "sg-catastrofes-cheias-e-deslizamentos",
"nome": "Cheias e deslizamentos"
},
{
"id": "sg-catastrofes-sismos-e-tsunamis",
"nome": "Sismos e tsunamis"
},
{
"id": "sg-catastrofes-incendios",
"nome": "Incêndios"
},
{
"id": "sg-catastrofes-neve-e-frio-intenso",
"nome": "Neve e frio intenso"
},
{
"id": "sg-catastrofes-quimicos-e-cinza",
"nome": "Químicos e cinza"
}
]
},
{
"id": "sc-casa-radiacao-e-nuclear",
"nome": "Radiação e nuclear",
"grupos": []
}
]
},
{
"id": "natureza",
"nome": "Natureza",
"desc": "Animais e plantas: reconhecer, conviver e evitar perigos.",
"subs": [
{
"id": "sc-natureza-animais",
"nome": "Animais",
"grupos": [
{
"id": "sg-animais-perigosos-e-picadas",
"nome": "Perigosos e picadas"
},
{
"id": "sg-animais-pegadas-e-rastos",
"nome": "Pegadas e rastos"
},
{
"id": "sg-animais-fauna-de-portugal",
"nome": "Fauna de Portugal"
},
{
"id": "sg-animais-fauna-de-outros-continentes",
"nome": "Fauna de outros continentes"
}
]
},
{
"id": "sc-natureza-plantas",
"nome": "Plantas",
"grupos": [
{
"id": "sg-plantas-arvores-e-flora",
"nome": "Árvores e flora"
}
]
}
]
},
{
"id": "ferramentas",
"nome": "Ferramentas e ofícios",
"desc": "Ferramentas, nós e cordas, cestaria e costura, madeira e materiais.",
"subs": [
{
"id": "sc-ferramentas-ferramentas",
"nome": "Ferramentas",
"grupos": [
{
"id": "sg-ferramentas-faca-machado-e-serra",
"nome": "Faca, machado e serra"
},
{
"id": "sg-ferramentas-afiar-manter-e-reparar",
"nome": "Afiar, manter e reparar"
},
{
"id": "sg-ferramentas-pedra-e-madeira",
"nome": "Pedra e madeira"
},
{
"id": "sg-ferramentas-metal-e-forja",
"nome": "Metal e forja"
}
]
},
{
"id": "sc-ferramentas-nos-e-cordas",
"nome": "Nós e cordas",
"grupos": []
},
{
"id": "sc-ferramentas-cestaria-fibras-e-costura",
"nome": "Cestaria, fibras e costura",
"grupos": []
},
{
"id": "sc-ferramentas-madeira-e-materiais",
"nome": "Madeira e materiais",
"grupos": []
}
]
},
{
"id": "energia",
"nome": "Energia e comunicação",
"desc": "Produzir e guardar energia, luz e comunicar sem rede.",
"subs": [
{
"id": "sc-energia-energia",
"nome": "Energia",
"grupos": []
},
{
"id": "sc-energia-comunicar-sem-rede",
"nome": "Comunicar sem rede",
"grupos": []
}
]
},
{
"id": "informatica",
"nome": "Informática",
"desc": "Programar e usar computadores e IA sem internet.",
"subs": [
{
"id": "sc-informatica-programar-sem-internet",
"nome": "Programar sem internet",
"grupos": []
},
{
"id": "sc-informatica-inteligencia-artificial",
"nome": "Inteligência artificial",
"grupos": []
}
]
}
];
var EST_SUB = {"essenciais-prioridades": ["essenciais", "sc-essenciais-prioridades-e-preparacao", null], "essenciais-regra-3": ["essenciais", "sc-essenciais-prioridades-e-preparacao", null], "ess-kit": ["essenciais", "sc-essenciais-prioridades-e-preparacao", null], "ess-avisar": ["essenciais", "sc-essenciais-prioridades-e-preparacao", null], "ess-perigos": ["essenciais", "sc-essenciais-prioridades-e-preparacao", null], "essenciais-racionamento": ["essenciais", "sc-essenciais-prioridades-e-preparacao", null], "essenciais-abrigo": ["essenciais", "sc-essenciais-abrigo-roupa-e-dormir", null], "ess-roupa": ["essenciais", "sc-essenciais-abrigo-roupa-e-dormir", null], "ess-dormir": ["essenciais", "sc-essenciais-abrigo-roupa-e-dormir", null], "essenciais-abrigo-neve": ["essenciais", "sc-essenciais-abrigo-roupa-e-dormir", null], "ess-calor": ["essenciais", "sc-essenciais-abrigo-roupa-e-dormir", null], "ferr-tenda": ["essenciais", "sc-essenciais-abrigo-roupa-e-dormir", null], "essenciais-fogo": ["essenciais", "sc-essenciais-fogo", null], "essenciais-fogo-sem-fosforos": ["essenciais", "sc-essenciais-fogo", null], "ess-chuva": ["essenciais", "sc-essenciais-fogo", null], "ess-fogo-seguro": ["essenciais", "sc-essenciais-fogo", null], "essenciais-orientacao": ["essenciais", "sc-essenciais-orientacao-e-ceu", null], "essenciais-mapa": ["essenciais", "sc-essenciais-orientacao-e-ceu", null], "ess-rota": ["essenciais", "sc-essenciais-orientacao-e-ceu", null], "essenciais-ceu": ["essenciais", "sc-essenciais-orientacao-e-ceu", null], "essenciais-sinalizacao": ["essenciais", "sc-essenciais-sinalizacao", null], "essenciais-grupo": ["essenciais", "sc-essenciais-gestao-do-grupo", null], "essenciais-documentos": ["essenciais", "sc-essenciais-documentos-dinheiro-e-folhas", null], "essenciais-folhas": ["essenciais", "sc-essenciais-documentos-dinheiro-e-folhas", null], "essenciais-treino-cenarios": ["essenciais", "sc-essenciais-treino", null], "essenciais-treino-decisoes": ["essenciais", "sc-essenciais-treino", null], "socorros-hemorragia": ["saude", "sc-saude-primeiros-socorros", "sg-primeiros-socorros-hemorragias-e-feridas"], "socorros-queimadura": ["saude", "sc-saude-primeiros-socorros", "sg-primeiros-socorros-queimaduras"], "socorros-fratura": ["saude", "sc-saude-primeiros-socorros", "sg-primeiros-socorros-ossos-e-articulacoes"], "socorros-entorse": ["saude", "sc-saude-primeiros-socorros", "sg-primeiros-socorros-ossos-e-articulacoes"], "socorros-luxacao": ["saude", "sc-saude-primeiros-socorros", "sg-primeiros-socorros-ossos-e-articulacoes"], "socorros-desmaio": ["saude", "sc-saude-primeiros-socorros", "sg-primeiros-socorros-consciencia-e-convulsoes"], "socorros-convulsao": ["saude", "sc-saude-primeiros-socorros", "sg-primeiros-socorros-consciencia-e-convulsoes"], "socorros-cabeca": ["saude", "sc-saude-primeiros-socorros", "sg-primeiros-socorros-consciencia-e-convulsoes"], "socorros-hipoglicemia": ["saude", "sc-saude-primeiros-socorros", "sg-primeiros-socorros-consciencia-e-convulsoes"], "socorros-engasgo": ["saude", "sc-saude-primeiros-socorros", "sg-primeiros-socorros-respiracao-e-coracao"], "socorros-afogamento": ["saude", "sc-saude-primeiros-socorros", "sg-primeiros-socorros-respiracao-e-coracao"], "socorros-rcp": ["saude", "sc-saude-primeiros-socorros", "sg-primeiros-socorros-respiracao-e-coracao"], "socorros-peito": ["saude", "sc-saude-primeiros-socorros", "sg-primeiros-socorros-respiracao-e-coracao"], "socorros-alergia": ["saude", "sc-saude-primeiros-socorros", "sg-primeiros-socorros-respiracao-e-coracao"], "socorros-olho": ["saude", "sc-saude-primeiros-socorros", "sg-primeiros-socorros-olhos-nariz-e-ouvidos"], "socorros-congelamento": ["saude", "sc-saude-primeiros-socorros", "sg-primeiros-socorros-calor-e-frio"], "socorros-calor-frio": ["saude", "sc-saude-primeiros-socorros", "sg-primeiros-socorros-calor-e-frio"], "socorros-intoxicacao": ["saude", "sc-saude-primeiros-socorros", "sg-primeiros-socorros-intoxicacoes-picadas-e-mordeduras"], "socorros-medicina": ["saude", "sc-saude-medicina-sem-medico", null], "essenciais-higiene": ["saude", "sc-saude-higiene-e-contagio", null], "agua-quanto": ["agua", "sc-agua-beber-e-racionar", null], "agua-desidratacao": ["agua", "sc-agua-beber-e-racionar", null], "agua-racionar": ["agua", "sc-agua-beber-e-racionar", null], "agua-armazenamento": ["agua", "sc-agua-beber-e-racionar", null], "agua-chuva": ["agua", "sc-agua-encontrar-e-captar", null], "agua-orvalho": ["agua", "sc-agua-encontrar-e-captar", null], "agua-plantas": ["agua", "sc-agua-encontrar-e-captar", null], "agua-captacao": ["agua", "sc-agua-encontrar-e-captar", null], "agua-origem": ["agua", "sc-agua-encontrar-e-captar", null], "agua-potavel": ["agua", "sc-agua-tratar-a-agua", null], "agua-cheiro": ["agua", "sc-agua-tratar-a-agua", null], "agua-tratar": ["agua", "sc-agua-tratar-a-agua", null], "agua-quimica": ["agua", "sc-agua-tratar-a-agua", null], "agua-carvao": ["agua", "sc-agua-tratar-a-agua", null], "agua-sal": ["agua", "sc-agua-tratar-a-agua", null], "agua-outras": ["agua", "sc-agua-outras-bebidas", null], "comida-regra": ["alimentacao", "sc-alimentacao-regras-de-seguranca", null], "comida-venenosas": ["alimentacao", "sc-alimentacao-regras-de-seguranca", null], "comida-enganos": ["alimentacao", "sc-alimentacao-regras-de-seguranca", null], "comida-segura": ["alimentacao", "sc-alimentacao-recolher-na-natureza", null], "comida-cogumelos": ["alimentacao", "sc-alimentacao-recolher-na-natureza", null], "comida-insetos": ["alimentacao", "sc-alimentacao-recolher-na-natureza", null], "comida-pinhoes": ["alimentacao", "sc-alimentacao-recolher-na-natureza", null], "comida-frutos": ["alimentacao", "sc-alimentacao-recolher-na-natureza", null], "comida-ervas": ["alimentacao", "sc-alimentacao-recolher-na-natureza", null], "plantas-comestiveis": ["alimentacao", "sc-alimentacao-recolher-na-natureza", null], "frutas-lista": ["alimentacao", "sc-alimentacao-frutas", null], "comida-alimentos": ["alimentacao", "sc-alimentacao-alimentos-calorias-e-plantio", null], "animais-caca": ["alimentacao", "sc-alimentacao-caca-e-pesca", "sg-caca-e-pesca-caca"], "comida-peixe-marisco": ["alimentacao", "sc-alimentacao-caca-e-pesca", "sg-caca-e-pesca-peixe-e-marisco"], "comida-peixe-doce": ["alimentacao", "sc-alimentacao-caca-e-pesca", "sg-caca-e-pesca-peixe-e-marisco"], "comida-proteina": ["alimentacao", "sc-alimentacao-caca-e-pesca", "sg-caca-e-pesca-peixe-e-marisco"], "animais-armadilhas": ["alimentacao", "sc-alimentacao-caca-e-pesca", "sg-caca-e-pesca-armadilhas-e-pesca-sem-cana"], "comida-brasas": ["alimentacao", "sc-alimentacao-cozinhar", null], "comida-cozer": ["alimentacao", "sc-alimentacao-cozinhar", null], "comida-gordura": ["alimentacao", "sc-alimentacao-cozinhar", null], "essenciais-cozinhar": ["alimentacao", "sc-alimentacao-cozinhar", null], "comida-conservar": ["alimentacao", "sc-alimentacao-conservar", "sg-conservar-curar-salgar-e-fumar"], "comida-enlatados": ["alimentacao", "sc-alimentacao-conservar", "sg-conservar-enlatados"], "comida-ovos": ["alimentacao", "sc-alimentacao-conservar", "sg-conservar-leite-e-ovos"], "plantas-cultivo": ["alimentacao", "sc-alimentacao-produzir", "sg-produzir-horta-e-sementes"], "comida-producao": ["alimentacao", "sc-alimentacao-produzir", "sg-produzir-sal-e-outros"], "plantas-conservar": ["alimentacao", "sc-alimentacao-conservar", "sg-conservar-ervas-secas"], "essenciais-operacao": ["casa", "sc-casa-operacao-em-casa", null], "essenciais-lixo": ["casa", "sc-casa-operacao-em-casa", null], "essenciais-frio": ["casa", "sc-casa-frio-calor-e-apagao", null], "essenciais-calor": ["casa", "sc-casa-frio-calor-e-apagao", null], "essenciais-apagao": ["casa", "sc-casa-frio-calor-e-apagao", null], "essenciais-estacoes": ["casa", "sc-casa-frio-calor-e-apagao", null], "clima-trovoada": ["casa", "sc-casa-catastrofes", "sg-catastrofes-tempo-e-avisos"], "clima-raio": ["casa", "sc-casa-catastrofes", "sg-catastrofes-tempo-e-avisos"], "clima-vento": ["casa", "sc-casa-catastrofes", "sg-catastrofes-tempo-e-avisos"], "clima-nevoeiro": ["casa", "sc-casa-catastrofes", "sg-catastrofes-tempo-e-avisos"], "clima-geada": ["casa", "sc-casa-catastrofes", "sg-catastrofes-tempo-e-avisos"], "clima-avisos": ["casa", "sc-casa-catastrofes", "sg-catastrofes-tempo-e-avisos"], "ess-tempo": ["casa", "sc-casa-catastrofes", "sg-catastrofes-tempo-e-avisos"], "clima-mare": ["casa", "sc-casa-catastrofes", "sg-catastrofes-tempo-e-avisos"], "clima-cheias": ["casa", "sc-casa-catastrofes", "sg-catastrofes-cheias-e-deslizamentos"], "clima-sismo": ["casa", "sc-casa-catastrofes", "sg-catastrofes-sismos-e-tsunamis"], "clima-incendio": ["casa", "sc-casa-catastrofes", "sg-catastrofes-incendios"], "clima-incendio-cenario": ["casa", "sc-casa-catastrofes", "sg-catastrofes-incendios"], "clima-neve": ["casa", "sc-casa-catastrofes", "sg-catastrofes-neve-e-frio-intenso"], "clima-avalanche": ["casa", "sc-casa-catastrofes", "sg-catastrofes-neve-e-frio-intenso"], "animais-pegadas": ["natureza", "sc-natureza-animais", "sg-animais-pegadas-e-rastos"], "animais-javali": ["natureza", "sc-natureza-animais", "sg-animais-pegadas-e-rastos"], "animais-veado": ["natureza", "sc-natureza-animais", "sg-animais-pegadas-e-rastos"], "animais-lobo": ["natureza", "sc-natureza-animais", "sg-animais-pegadas-e-rastos"], "animais-raposa": ["natureza", "sc-natureza-animais", "sg-animais-pegadas-e-rastos"], "animais-cobras": ["natureza", "sc-natureza-animais", "sg-animais-perigosos-e-picadas"], "animais-cobra-inofensiva": ["natureza", "sc-natureza-animais", "sg-animais-perigosos-e-picadas"], "animais-aranhas": ["natureza", "sc-natureza-animais", "sg-animais-perigosos-e-picadas"], "animais-escorpiao": ["natureza", "sc-natureza-animais", "sg-animais-perigosos-e-picadas"], "animais-aranhas-venenosas": ["natureza", "sc-natureza-animais", "sg-animais-perigosos-e-picadas"], "animais-vespas": ["natureza", "sc-natureza-animais", "sg-animais-perigosos-e-picadas"], "animais-picada": ["natureza", "sc-natureza-animais", "sg-animais-perigosos-e-picadas"], "animais-carracas": ["natureza", "sc-natureza-animais", "sg-animais-perigosos-e-picadas"], "animais-medusas": ["natureza", "sc-natureza-animais", "sg-animais-perigosos-e-picadas"], "animais-mosquitos": ["natureza", "sc-natureza-animais", "sg-animais-perigosos-e-picadas"], "animais-caes": ["natureza", "sc-natureza-animais", "sg-animais-perigosos-e-picadas"], "animais-aves": ["natureza", "sc-natureza-animais", "sg-animais-fauna-de-portugal"], "animais-lagartos": ["natureza", "sc-natureza-animais", "sg-animais-fauna-de-portugal"], "animais-ratos": ["natureza", "sc-natureza-animais", "sg-animais-fauna-de-portugal"], "animais-morcegos": ["natureza", "sc-natureza-animais", "sg-animais-fauna-de-portugal"], "animais-fauna": ["natureza", "sc-natureza-animais", "sg-animais-fauna-de-portugal"], "plantas-aloe": ["natureza", "sc-natureza-plantas", null], "plantas-camomila": ["natureza", "sc-natureza-plantas", null], "plantas-eucalipto": ["natureza", "sc-natureza-plantas", null], "plantas-hera": ["natureza", "sc-natureza-plantas", null], "plantas-mamona": ["natureza", "sc-natureza-plantas", null], "plantas-cidreira": ["natureza", "sc-natureza-plantas", null], "plantas-musgo": ["natureza", "sc-natureza-plantas", null], "plantas-salgueiro": ["natureza", "sc-natureza-plantas", null], "plantas-silva": ["natureza", "sc-natureza-plantas", null], "plantas-leitosas": ["natureza", "sc-natureza-plantas", null], "plantas-pinheiro": ["natureza", "sc-natureza-plantas", null], "essenciais-ferramentas": ["ferramentas", "sc-ferramentas-ferramentas", "sg-ferramentas-afiar-manter-e-reparar"], "ferramentas-metal": ["ferramentas", "sc-ferramentas-ferramentas", "sg-ferramentas-metal-e-forja"], "ferramentas-pedra-madeira": ["ferramentas", "sc-ferramentas-ferramentas", "sg-ferramentas-pedra-e-madeira"], "manuais-nos": ["ferramentas", "sc-ferramentas-nos-e-cordas", null], "manuais-escota": ["ferramentas", "sc-ferramentas-nos-e-cordas", null], "manuais-correr": ["ferramentas", "sc-ferramentas-nos-e-cordas", null], "manuais-pescador": ["ferramentas", "sc-ferramentas-nos-e-cordas", null], "manuais-catau": ["ferramentas", "sc-ferramentas-nos-e-cordas", null], "manuais-amarracao": ["ferramentas", "sc-ferramentas-nos-e-cordas", null], "manuais-cordas": ["ferramentas", "sc-ferramentas-nos-e-cordas", null], "manuais-cesto": ["ferramentas", "sc-ferramentas-cestaria-fibras-e-costura", null], "manuais-esteira": ["ferramentas", "sc-ferramentas-cestaria-fibras-e-costura", null], "manuais-saco": ["ferramentas", "sc-ferramentas-cestaria-fibras-e-costura", null], "manuais-fibras": ["ferramentas", "sc-ferramentas-cestaria-fibras-e-costura", null], "manuais-costura": ["ferramentas", "sc-ferramentas-cestaria-fibras-e-costura", null], "manuais-madeira": ["ferramentas", "sc-ferramentas-madeira-e-materiais", null], "manuais-entalhe": ["ferramentas", "sc-ferramentas-madeira-e-materiais", null], "manuais-secar": ["ferramentas", "sc-ferramentas-madeira-e-materiais", null], "manuais-colher": ["ferramentas", "sc-ferramentas-madeira-e-materiais", null], "manuais-cola": ["ferramentas", "sc-ferramentas-madeira-e-materiais", null], "essenciais-materiais": ["ferramentas", "sc-ferramentas-madeira-e-materiais", null], "energia-basico": ["energia", "sc-energia-energia", null], "energia-produzir": ["energia", "sc-energia-energia", null], "energia-armazenar": ["energia", "sc-energia-energia", null], "energia-usar": ["energia", "sc-energia-energia", null], "energia-seguranca": ["energia", "sc-energia-energia", null], "essenciais-energia": ["energia", "sc-energia-energia", null], "essenciais-luz": ["energia", "sc-energia-energia", null], "essenciais-comunicar": ["energia", "sc-energia-comunicar-sem-rede", null], "informatica-basico": ["informatica", "sc-informatica-programar-sem-internet", null], "ferr-faca": ["ferramentas", "sc-ferramentas-ferramentas", "sg-ferramentas-faca-machado-e-serra"], "ferr-machado": ["ferramentas", "sc-ferramentas-ferramentas", "sg-ferramentas-faca-machado-e-serra"], "ferr-serra": ["ferramentas", "sc-ferramentas-ferramentas", "sg-ferramentas-faca-machado-e-serra"], "ferr-afiar": ["ferramentas", "sc-ferramentas-ferramentas", "sg-ferramentas-faca-machado-e-serra"], "ferr-silex": ["ferramentas", "sc-ferramentas-ferramentas", "sg-ferramentas-pedra-e-madeira"], "ferr-cabo": ["ferramentas", "sc-ferramentas-ferramentas", "sg-ferramentas-pedra-e-madeira"], "ferr-martelo": ["ferramentas", "sc-ferramentas-ferramentas", "sg-ferramentas-pedra-e-madeira"], "ferr-lanca": ["ferramentas", "sc-ferramentas-ferramentas", "sg-ferramentas-pedra-e-madeira"], "ferr-vara": ["ferramentas", "sc-ferramentas-ferramentas", "sg-ferramentas-pedra-e-madeira"], "ferr-pa": ["ferramentas", "sc-ferramentas-ferramentas", "sg-ferramentas-pedra-e-madeira"], "ferr-cinzel": ["ferramentas", "sc-ferramentas-ferramentas", "sg-ferramentas-pedra-e-madeira"], "ferr-bambu": ["ferramentas", "sc-ferramentas-ferramentas", "sg-ferramentas-pedra-e-madeira"], "ferr-gancho": ["ferramentas", "sc-ferramentas-ferramentas", "sg-ferramentas-pedra-e-madeira"], "ferr-recipiente": ["ferramentas", "sc-ferramentas-ferramentas", "sg-ferramentas-pedra-e-madeira"], "ferr-pinca": ["ferramentas", "sc-ferramentas-ferramentas", "sg-ferramentas-pedra-e-madeira"], "ferr-tripe": ["ferramentas", "sc-ferramentas-ferramentas", "sg-ferramentas-pedra-e-madeira"], "ferr-crivo": ["ferramentas", "sc-ferramentas-ferramentas", "sg-ferramentas-pedra-e-madeira"], "ferr-furador": ["ferramentas", "sc-ferramentas-ferramentas", "sg-ferramentas-pedra-e-madeira"], "ferr-arco": ["essenciais", "sc-essenciais-fogo", null], "essenciais-agua": ["alimentacao", "sc-alimentacao-produzir", "sg-produzir-horta-e-sementes"], "essenciais-saude-basica": ["saude", "sc-saude-doencas-e-infecoes", null], "rad-abrigo": ["casa", "sc-casa-radiacao-e-nuclear", null], "rad-cuidados": ["casa", "sc-casa-radiacao-e-nuclear", null], "rad-iodo": ["casa", "sc-casa-radiacao-e-nuclear", null], "rad-principios": ["casa", "sc-casa-radiacao-e-nuclear", null], "rad-medir": ["casa", "sc-casa-radiacao-e-nuclear", null], "prep-infusoes": ["saude", "sc-saude-medicina-sem-medico", null], "prep-fogo": ["essenciais", "sc-essenciais-fogo", null], "animais-flora-fauna": ["natureza", "sc-natureza-plantas", "sg-plantas-arvores-e-flora"], "clima-cenarios": ["casa", "sc-casa-catastrofes", null], "informatica-ia-usar": ["informatica", "sc-informatica-inteligencia-artificial", null], "informatica-ia-construir": ["informatica", "sc-informatica-inteligencia-artificial", null], "energia-agua": ["energia", "sc-energia-energia", null], "energia-vento": ["energia", "sc-energia-energia", null]};
var EST_ITEM = {"op-dor-cabeca": ["saude", "sc-saude-sinais-e-sintomas", null], "op-tinha": ["saude", "sc-saude-pele-parasitas-e-incomodos", null], "op-insonia": ["saude", "sc-saude-saude-mental", null], "op-primeiros-socorros-psicologicos": ["saude", "sc-saude-saude-mental", null], "op-biberoes-emergencia": ["saude", "sc-saude-higiene-e-contagio", null], "op-comida-cheia": ["alimentacao", "sc-alimentacao-regras-de-seguranca", null], "op-temperaturas-cozinhar": ["alimentacao", "sc-alimentacao-cozinhar", null], "op-sinais-terra-ar": ["essenciais", "sc-essenciais-sinalizacao", null], "op-deficiencia-emergencia": ["essenciais", "sc-essenciais-gestao-do-grupo", null], "op-stress-catastrofe": ["saude", "sc-saude-saude-mental", null], "op-criancas-catastrofe": ["saude", "sc-saude-saude-mental", null], "op-faixa-combustivel": ["casa", "sc-casa-catastrofes", "sg-catastrofes-incendios"], "op-sismo-preparar-casa": ["casa", "sc-casa-catastrofes", "sg-catastrofes-sismos-e-tsunamis"], "op-carro-neve": ["casa", "sc-casa-catastrofes", "sg-catastrofes-neve-e-frio-intenso"], "op-agua-escondida-casa": ["agua", "sc-agua-encontrar-e-captar", null], "op-secar-fruta": ["alimentacao", "sc-alimentacao-conservar", "sg-conservar-sem-frigorifico"], "op-processionaria": ["natureza", "sc-natureza-animais", "sg-animais-perigosos-e-picadas"], "op-posicao-lateral": ["saude", "sc-saude-primeiros-socorros", "sg-primeiros-socorros-respiracao-e-coracao"], "op-desfibrilhador": ["saude", "sc-saude-primeiros-socorros", "sg-primeiros-socorros-respiracao-e-coracao"], "op-asma-crise": ["saude", "sc-saude-primeiros-socorros", "sg-primeiros-socorros-respiracao-e-coracao"], "op-estado-choque": ["saude", "sc-saude-primeiros-socorros", "sg-primeiros-socorros-hemorragias-e-feridas"], "op-hemorragia-nasal": ["saude", "sc-saude-primeiros-socorros", "sg-primeiros-socorros-hemorragias-e-feridas"], "op-ferida-tetano": ["saude", "sc-saude-primeiros-socorros", "sg-primeiros-socorros-hemorragias-e-feridas"], "op-bolhas-pes": ["saude", "sc-saude-primeiros-socorros", "sg-primeiros-socorros-hemorragias-e-feridas"], "op-tipos-sangue": ["saude", "sc-saude-primeiros-socorros", "sg-primeiros-socorros-hemorragias-e-feridas"], "sint-hemorragia": ["saude", "sc-saude-primeiros-socorros", "sg-primeiros-socorros-hemorragias-e-feridas"], "op-queimadura-quimica": ["saude", "sc-saude-primeiros-socorros", "sg-primeiros-socorros-queimaduras"], "op-queimadura-solar": ["saude", "sc-saude-primeiros-socorros", "sg-primeiros-socorros-queimaduras"], "sint-queimadura": ["saude", "sc-saude-primeiros-socorros", "sg-primeiros-socorros-queimaduras"], "op-lesao-coluna": ["saude", "sc-saude-primeiros-socorros", "sg-primeiros-socorros-ossos-e-articulacoes"], "sint-entorse": ["saude", "sc-saude-primeiros-socorros", "sg-primeiros-socorros-ossos-e-articulacoes"], "op-intoxicacao-ingestao": ["saude", "sc-saude-primeiros-socorros", "sg-primeiros-socorros-intoxicacoes-picadas-e-mordeduras"], "op-mordedura-animal": ["saude", "sc-saude-primeiros-socorros", "sg-primeiros-socorros-intoxicacoes-picadas-e-mordeduras"], "op-peixe-aranha": ["saude", "sc-saude-primeiros-socorros", "sg-primeiros-socorros-intoxicacoes-picadas-e-mordeduras"], "op-objeto-nariz-ouvido": ["saude", "sc-saude-primeiros-socorros", "sg-primeiros-socorros-olhos-nariz-e-ouvidos"], "op-dente-partido": ["saude", "sc-saude-primeiros-socorros", "sg-primeiros-socorros-olhos-nariz-e-ouvidos"], "op-dor-dentes": ["saude", "sc-saude-primeiros-socorros", "sg-primeiros-socorros-olhos-nariz-e-ouvidos"], "op-dor-ouvido": ["saude", "sc-saude-primeiros-socorros", "sg-primeiros-socorros-olhos-nariz-e-ouvidos"], "op-conjuntivite": ["saude", "sc-saude-primeiros-socorros", "sg-primeiros-socorros-olhos-nariz-e-ouvidos"], "op-kit-primeiros-socorros": ["saude", "sc-saude-primeiros-socorros", "sg-primeiros-socorros-kit-e-situacoes-especiais"], "op-parto-emergencia": ["saude", "sc-saude-primeiros-socorros", "sg-primeiros-socorros-kit-e-situacoes-especiais"], "sinais-112": ["saude", "sc-saude-sinais-e-sintomas", null], "sint-febre": ["saude", "sc-saude-sinais-e-sintomas", null], "febre-infecao": ["saude", "sc-saude-sinais-e-sintomas", null], "febre-calor": ["saude", "sc-saude-sinais-e-sintomas", null], "febre-medicamento": ["saude", "sc-saude-sinais-e-sintomas", null], "sint-diarreia": ["saude", "sc-saude-sinais-e-sintomas", null], "diarreia-gastro": ["saude", "sc-saude-sinais-e-sintomas", null], "diarreia-intoxicacao": ["saude", "sc-saude-sinais-e-sintomas", null], "diarreia-antibiotico": ["saude", "sc-saude-sinais-e-sintomas", null], "sint-peito": ["saude", "sc-saude-sinais-e-sintomas", null], "op-avc-sinais": ["saude", "sc-saude-sinais-e-sintomas", null], "op-sepsis-sinais": ["saude", "sc-saude-sinais-e-sintomas", null], "op-meningite-sinais": ["saude", "sc-saude-sinais-e-sintomas", null], "op-apendicite-sinais": ["saude", "sc-saude-sinais-e-sintomas", null], "op-constipacao": ["saude", "sc-saude-doencas-e-infecoes", null], "op-gripe": ["saude", "sc-saude-doencas-e-infecoes", null], "op-dor-garganta": ["saude", "sc-saude-doencas-e-infecoes", null], "op-colera": ["saude", "sc-saude-doencas-e-infecoes", null], "op-hepatite-a": ["saude", "sc-saude-doencas-e-infecoes", null], "op-febre-tifoide": ["saude", "sc-saude-doencas-e-infecoes", null], "op-leptospirose": ["saude", "sc-saude-doencas-e-infecoes", null], "op-doenca-lyme": ["saude", "sc-saude-doencas-e-infecoes", null], "op-botulismo": ["saude", "sc-saude-doencas-e-infecoes", null], "op-escorbuto": ["saude", "sc-saude-doencas-e-infecoes", null], "op-infecao-urinaria": ["saude", "sc-saude-doencas-e-infecoes", null], "op-celulite-infecao": ["saude", "sc-saude-doencas-e-infecoes", null], "op-varicela": ["saude", "sc-saude-doencas-e-infecoes", null], "op-sarampo": ["saude", "sc-saude-doencas-e-infecoes", null], "op-impetigo": ["saude", "sc-saude-doencas-e-infecoes", null], "op-piolhos": ["saude", "sc-saude-pele-parasitas-e-incomodos", null], "op-sarna": ["saude", "sc-saude-pele-parasitas-e-incomodos", null], "op-percevejos": ["saude", "sc-saude-pele-parasitas-e-incomodos", null], "op-oxiuros": ["saude", "sc-saude-pele-parasitas-e-incomodos", null], "op-pe-atleta": ["saude", "sc-saude-pele-parasitas-e-incomodos", null], "op-pe-trincheira": ["saude", "sc-saude-pele-parasitas-e-incomodos", null], "op-prisao-ventre": ["saude", "sc-saude-pele-parasitas-e-incomodos", null], "op-isolar-doente-casa": ["saude", "sc-saude-higiene-e-contagio", null], "op-contacto-proximo-casa": ["saude", "sc-saude-higiene-e-contagio", null], "op-higiene-pouca-agua": ["saude", "sc-saude-higiene-e-contagio", null], "op-soro-reidratacao": ["saude", "sc-saude-medicina-sem-medico", null], "op-ervas-perigosas": ["saude", "sc-saude-medicina-sem-medico", null], "op-erva-agnocasto-exemplo": ["saude", "sc-saude-medicina-sem-medico", null], "op-insulina-sem-frio": ["saude", "sc-saude-medicina-sem-medico", null], "op-medicamentos-desastre": ["saude", "sc-saude-medicina-sem-medico", null], "op-ataque-panico": ["saude", "sc-saude-saude-mental", null], "op-frieiras": ["saude", "sc-saude-primeiros-socorros", "sg-primeiros-socorros-calor-e-frio"], "op-leite-cru": ["alimentacao", "sc-alimentacao-conservar", "sg-conservar-leite-e-ovos"], "op-ovos-caseiros": ["alimentacao", "sc-alimentacao-conservar", "sg-conservar-leite-e-ovos"], "op-fumar-carne-aves": ["alimentacao", "sc-alimentacao-conservar", "sg-conservar-curar-salgar-e-fumar"], "op-frigorifico-apagao": ["alimentacao", "sc-alimentacao-conservar", "sg-conservar-sem-frigorifico"], "op-agua-sodis": ["agua", "sc-agua-tratar-a-agua", null], "op-poco-desinfetar": ["agua", "sc-agua-tratar-a-agua", null], "op-rega-gota": ["alimentacao", "sc-alimentacao-produzir", "sg-produzir-horta-e-sementes"], "op-hidroponia": ["alimentacao", "sc-alimentacao-produzir", "sg-produzir-horta-e-sementes"], "op-rotacao-culturas": ["alimentacao", "sc-alimentacao-produzir", "sg-produzir-horta-e-sementes"], "op-tsunami": ["casa", "sc-casa-catastrofes", "sg-catastrofes-sismos-e-tsunamis"], "op-preso-escombros": ["casa", "sc-casa-catastrofes", "sg-catastrofes-sismos-e-tsunamis"], "op-estrada-inundada": ["casa", "sc-casa-catastrofes", "sg-catastrofes-cheias-e-deslizamentos"], "op-deslizamento-terras": ["casa", "sc-casa-catastrofes", "sg-catastrofes-cheias-e-deslizamentos"], "op-limpeza-cheia": ["casa", "sc-casa-catastrofes", "sg-catastrofes-cheias-e-deslizamentos"], "op-roupa-cheia": ["casa", "sc-casa-catastrofes", "sg-catastrofes-cheias-e-deslizamentos"], "op-fumo-incendio": ["casa", "sc-casa-catastrofes", "sg-catastrofes-incendios"], "op-cinza-vulcanica": ["casa", "sc-casa-catastrofes", "sg-catastrofes-quimicos-e-cinza"], "op-abrigo-quimico": ["casa", "sc-casa-catastrofes", "sg-catastrofes-quimicos-e-cinza"], "cenario-sismo": ["casa", "sc-casa-catastrofes", "sg-catastrofes-sismos-e-tsunamis"], "cenario-cheia": ["casa", "sc-casa-catastrofes", "sg-catastrofes-cheias-e-deslizamentos"], "comu-espelho": ["essenciais", "sc-essenciais-sinalizacao", null], "guia-sinal-sos": ["essenciais", "sc-essenciais-sinalizacao", null], "comu-plano-contacto": ["essenciais", "sc-essenciais-gestao-do-grupo", null], "op-folha-medicacao": ["essenciais", "sc-essenciais-documentos-dinheiro-e-folhas", null], "fau-escorpiao": ["natureza", "sc-natureza-animais", "sg-animais-perigosos-e-picadas"], "fau-vibora": ["natureza", "sc-natureza-animais", "sg-animais-perigosos-e-picadas"], "sobreiro": ["natureza", "sc-natureza-plantas", "sg-plantas-arvores-e-flora"], "azinheira": ["natureza", "sc-natureza-plantas", "sg-plantas-arvores-e-flora"], "pinheiro-bravo": ["natureza", "sc-natureza-plantas", "sg-plantas-arvores-e-flora"], "eucalipto": ["natureza", "sc-natureza-plantas", "sg-plantas-arvores-e-flora"], "castanheiro": ["natureza", "sc-natureza-plantas", "sg-plantas-arvores-e-flora"], "oliveira": ["natureza", "sc-natureza-plantas", "sg-plantas-arvores-e-flora"], "urze": ["natureza", "sc-natureza-plantas", "sg-plantas-arvores-e-flora"], "papoila": ["natureza", "sc-natureza-plantas", "sg-plantas-arvores-e-flora"], "lobo-iberico": ["natureza", "sc-natureza-animais", "sg-animais-fauna-de-portugal"], "cabra-montes": ["natureza", "sc-natureza-animais", "sg-animais-fauna-de-portugal"], "leao": ["natureza", "sc-natureza-animais", "sg-animais-fauna-de-outros-continentes"], "elefante-africano": ["natureza", "sc-natureza-animais", "sg-animais-fauna-de-outros-continentes"], "girafa": ["natureza", "sc-natureza-animais", "sg-animais-fauna-de-outros-continentes"], "tigre": ["natureza", "sc-natureza-animais", "sg-animais-fauna-de-outros-continentes"], "panda-gigante": ["natureza", "sc-natureza-animais", "sg-animais-fauna-de-outros-continentes"], "ornitorrinco": ["natureza", "sc-natureza-animais", "sg-animais-fauna-de-outros-continentes"], "planta-cuidados": ["alimentacao", "sc-alimentacao-regras-de-seguranca", null], "sal-evaporacao": ["alimentacao", "sc-alimentacao-produzir", "sg-produzir-sal"], "compostagem": ["alimentacao", "sc-alimentacao-produzir", "sg-produzir-horta-e-sementes"], "sementes-guardar": ["alimentacao", "sc-alimentacao-produzir", "sg-produzir-horta-e-sementes"], "higiene-maos": ["saude", "sc-saude-higiene-e-contagio", null], "higiene-latrina": ["saude", "sc-saude-higiene-e-contagio", null], "sint-fratura": ["saude", "sc-saude-primeiros-socorros", "sg-primeiros-socorros-ossos-e-articulacoes"], "op-galinhas-agua-comida": ["alimentacao", "sc-alimentacao-produzir", null], "op-coalhada-caseira": ["alimentacao", "sc-alimentacao-conservar", "sg-conservar-leite-e-ovos"], "op-toupeiras-horta": ["natureza", "sc-natureza-animais", null], "op-enxame-abelhas": ["natureza", "sc-natureza-animais", "sg-animais-perigosos-e-picadas"], "op-aves-horta-redes": ["alimentacao", "sc-alimentacao-produzir", "sg-produzir-horta-e-sementes"], "op-luto": ["saude", "sc-saude-saude-mental", null], "op-biotoxinas-marisco": ["alimentacao", "sc-alimentacao-caca-e-pesca", "sg-caca-e-pesca-peixe-e-marisco"], "op-carne-seca": ["alimentacao", "sc-alimentacao-conservar", "sg-conservar-curar-salgar-e-fumar"], "op-filtros-agua-portateis": ["agua", "sc-agua-tratar-a-agua", null], "op-sacos-areia": ["casa", "sc-casa-catastrofes", "sg-catastrofes-cheias-e-deslizamentos"], "op-tornado": ["casa", "sc-casa-catastrofes", "sg-catastrofes-tempo-e-avisos"], "op-agueiro": ["casa", "sc-casa-catastrofes", "sg-catastrofes-tempo-e-avisos"], "op-escada-segura": ["ferramentas", "sc-ferramentas-ferramentas", null], "op-motosserra": ["ferramentas", "sc-ferramentas-ferramentas", "sg-ferramentas-faca-machado-e-serra"], "op-deposito-agua-limpar": ["agua", "sc-agua-tratar-a-agua", null], "op-restos-comida": ["alimentacao", "sc-alimentacao-regras-de-seguranca", null], "op-unha-encravada": ["saude", "sc-saude-pele-parasitas-e-incomodos", null], "op-urticaria": ["saude", "sc-saude-pele-parasitas-e-incomodos", null], "op-quimico-olho": ["saude", "sc-saude-primeiros-socorros", "sg-primeiros-socorros-olhos-nariz-e-ouvidos"], "op-convulsao-febril": ["saude", "sc-saude-primeiros-socorros", "sg-primeiros-socorros-consciencia-e-convulsoes"], "op-objeto-espetado": ["saude", "sc-saude-primeiros-socorros", "sg-primeiros-socorros-hemorragias-e-feridas"], "op-tipoia-braco": ["saude", "sc-saude-primeiros-socorros", "sg-primeiros-socorros-ossos-e-articulacoes"], "op-vespa-asiatica": ["natureza", "sc-natureza-animais", "sg-animais-perigosos-e-picadas"], "op-cloro-gas": ["casa", "sc-casa-catastrofes", "sg-catastrofes-quimicos-e-cinza"], "op-chucrute": ["alimentacao", "sc-alimentacao-conservar", "sg-conservar-sem-frigorifico"], "op-formula-bebe": ["agua", "sc-agua-outras-bebidas", null], "op-cinza-incendio": ["casa", "sc-casa-catastrofes", "sg-catastrofes-incendios"], "op-neve-gelo": ["casa", "sc-casa-catastrofes", "sg-catastrofes-neve-e-frio-intenso"], "op-triquinose-caca": ["alimentacao", "sc-alimentacao-caca-e-pesca", "sg-caca-e-pesca-caca"], "op-queijo-fresco": ["alimentacao", "sc-alimentacao-conservar", "sg-conservar-leite-e-ovos"], "op-fumagem-frio-aviso": ["alimentacao", "sc-alimentacao-conservar", "sg-conservar-curar-salgar-e-fumar"], "op-afugentar-animais-horta": ["alimentacao", "sc-alimentacao-produzir", "sg-produzir-horta-e-sementes"], "op-cabras-alimentacao": ["alimentacao", "sc-alimentacao-produzir", null], "op-herpes-labial": ["saude", "sc-saude-pele-parasitas-e-incomodos", null], "op-rcp-crianca-bebe": ["saude", "sc-saude-primeiros-socorros", "sg-primeiros-socorros-respiracao-e-coracao"], "op-engasgo-crianca-bebe": ["saude", "sc-saude-primeiros-socorros", "sg-primeiros-socorros-respiracao-e-coracao"], "op-agua-fria-flutuar": ["saude", "sc-saude-primeiros-socorros", "sg-primeiros-socorros-calor-e-frio"], "op-furunculo": ["saude", "sc-saude-pele-parasitas-e-incomodos", null], "op-dor-costas": ["saude", "sc-saude-sinais-e-sintomas", null], "op-bolor-alimentos": ["alimentacao", "sc-alimentacao-regras-de-seguranca", null], "op-guardar-batatas-cebolas": ["alimentacao", "sc-alimentacao-conservar", "sg-conservar-sem-frigorifico"], "op-telemovel-emergencia": ["energia", "sc-energia-comunicar-sem-rede", null], "op-gelo-espessura": ["casa", "sc-casa-catastrofes", "sg-catastrofes-neve-e-frio-intenso"], "op-gelo-cair": ["saude", "sc-saude-primeiros-socorros", "sg-primeiros-socorros-calor-e-frio"], "op-picles-vinagre": ["alimentacao", "sc-alimentacao-conservar", "sg-conservar-enlatados"], "op-feijao-seco-guardar": ["alimentacao", "sc-alimentacao-conservar", "sg-conservar-sem-frigorifico"]};
var EST_OCULTAR_VAZIA = ["essenciais-saude-basica", "essenciais-operacao", "essenciais-agua", "animais-flora-fauna", "clima-cenarios"];
var EST_FALLBACK = {"essenciais": "essenciais", "radiacao": "casa", "preparos": "saude", "agua": "agua", "comida": "alimentacao", "ferramentas": "ferramentas", "manuais": "ferramentas", "animais": "natureza", "caca-pesca": "alimentacao", "socorros": "saude", "clima": "casa", "plantas": "natureza", "informatica": "informatica", "energia": "energia", "frutas": "alimentacao"};

/* Registo de tudo o que tem página: categorias, subcategorias, sub-subcategorias e temas (subsecções antigas).
   EST_REG[id] = { cat, sub, pai, cadeia } — cadeia são os contentores acima da página, do topo para baixo. */
var EST_REG = {};
var EST_ATIVA = false;

function estContentor(id, nome, desc) {
  return { id: id, nome: nome, desc: desc || '', html: '<p>' + (desc || '') + '</p>', novo: true, grupos: [], temas: [], proprios: [], itens: [] };
}

function reorganizarCategorias() {
  if (typeof EST_CATS === 'undefined' || typeof CATS === 'undefined') return;
  var novas = [], porId = {}, porNomeCat = {};
  EST_CATS.forEach(function (c) {
    var cat = { id: c.id, nome: c.nome, desc: c.desc, subs: [] };
    c.subs.forEach(function (s) {
      var sc = estContentor(s.id, s.nome, '');
      sc.grupos = s.grupos.map(function (gr) { var g = estContentor(gr.id, gr.nome, ''); porId[g.id] = g; return g; });
      porId[s.id] = sc;
      cat.subs.push(sc);
    });
    porId[c.id] = cat; porNomeCat[c.id] = cat;
    novas.push(cat);
  });
  function destino(d) { return d ? porId[d[2] || d[1]] : null; }
  function outros(catAntiga) {
    var cid = EST_FALLBACK[catAntiga] || 'essenciais', cat = porNomeCat[cid], id = 'sc-' + cid + '-outros';
    if (!porId[id]) { porId[id] = estContentor(id, 'Outros temas', 'Temas que ainda não têm subcategoria própria.'); cat.subs.push(porId[id]); }
    return porId[id];
  }
  var colocado = {};
  CATS.forEach(function (c) {
    (c.subs || []).forEach(function (s) {
      var alvo = destino(EST_SUB[s.id]) || outros(c.id);
      var ficam = [];
      (s.itens || []).forEach(function (i) {
        if (colocado[i]) return;
        var d = destino(EST_ITEM[i]);
        if (d && d !== alvo) d.proprios.push(i); else ficam.push(i);
        colocado[i] = true;
      });
      s.itens = ficam;
      if (!ficam.length && EST_OCULTAR_VAZIA.indexOf(s.id) >= 0) return;
      alvo.temas.push(s);
    });
  });
  /* Temas do utilizador gravados já com ids da estrutura nova */
  (typeof TEMAS_LINHAS !== 'undefined' ? TEMAS_LINHAS : []).forEach(function (l) {
    var d = l.documento;
    if (!d || !d.tema || !d.tema.id || colocado[d.tema.id] || !NOS[d.tema.id]) return;
    var alvo = porId[l.subseccao_id] || (porNomeCat[l.categoria_id] ? outros(l.categoria_id) : null);
    if (alvo) { (alvo.proprios || (alvo.itens = alvo.itens || [])).push(d.tema.id); colocado[d.tema.id] = true; }
  });
  /* Tirar contentores vazios; preencher itens (lista plana, para pesquisa, estoque e localização da ficha) */
  function vazio(x) { return !x.temas.length && !x.proprios.length && !x.grupos.length; }
  novas.forEach(function (cat) {
    cat.subs.forEach(function (sc) { sc.grupos = sc.grupos.filter(function (g) { return !vazio(g); }); });
    cat.subs = cat.subs.filter(function (sc) { return !vazio(sc); });
    cat.subs.forEach(function (sc) {
      function plano(x) {
        var l = x.proprios.slice();
        x.temas.forEach(function (t) { l = l.concat(t.itens || []); });
        return l;
      }
      sc.grupos.forEach(function (g) { g.itens = plano(g); });
      sc.itens = plano(sc);
      sc.grupos.forEach(function (g) { sc.itens = sc.itens.concat(g.itens); });
      var n = sc.grupos.length, t = sc.temas.length + sc.grupos.reduce(function (a, g) { return a + g.temas.length; }, 0);
      sc.desc = (n ? sc.grupos.map(function (g) { return g.nome; }).join(', ') : sc.temas.slice(0, 4).map(function (x) { return x.nome; }).join(', ')) || sc.itens.length + ' fichas';
      sc.html = '<p>' + sc.desc + '.</p>';
      sc.grupos.forEach(function (g) { g.desc = g.temas.slice(0, 4).map(function (x) { return x.nome; }).join(', ') || g.itens.length + ' fichas'; g.html = '<p>' + g.desc + '.</p>'; });
      /* Categoria da ficha no índice */
      sc.itens.forEach(function (i) { if (NOS[i]) NOS[i].cat = cat.nome; });
      /* Registo das páginas */
      EST_REG[sc.id] = { cat: cat, sub: sc, pai: cat, cadeia: [] };
      sc.grupos.forEach(function (g) {
        EST_REG[g.id] = { cat: cat, sub: g, pai: sc, cadeia: [sc] };
        g.temas.forEach(function (t) { EST_REG[t.id] = { cat: cat, sub: t, pai: g, cadeia: [sc, g] }; });
      });
      sc.temas.forEach(function (t) { EST_REG[t.id] = { cat: cat, sub: t, pai: sc, cadeia: [sc] }; });
    });
  });
  /* Índice: categorias novas primeiro; as antigas só ficam se ainda tiverem fichas fora da árvore */
  if (typeof NOS_CATEGORIAS !== 'undefined') {
    var antigas = NOS_CATEGORIAS.slice();
    NOS_CATEGORIAS.length = 0;
    novas.forEach(function (c) { NOS_CATEGORIAS.push(c.nome); });
    antigas.forEach(function (n) { if (NOS_CATEGORIAS.indexOf(n) < 0) NOS_CATEGORIAS.push(n); });
  }
  CATS.splice.apply(CATS, [0, CATS.length].concat(novas));
  EST_ATIVA = true;
}

/* Lista onde uma página está (para «anterior» e «seguinte») */
function estIrmaos(reg) {
  var p = reg.pai;
  if (p === reg.cat) return reg.cat.subs;
  return reg.sub.novo ? p.grupos : p.temas;
}
function estContar(x) { return (x.itens || []).length; }
