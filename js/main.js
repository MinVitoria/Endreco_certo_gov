function buscarDados(){


let tema =
document.getElementById("tema").value;


let resultado =
document.getElementById("resultado");



let links = {


agrotoxicos:{

nome:"Uso de agrotóxicos no litoral de São Paulo",

site:
"https://dados.gov.br/"

},


qualidade:{

nome:"Qualidade da água",

site:
"https://www.gov.br/ana/pt-br"

},


desmatamento:{

nome:"Monitoramento ambiental",

site:
"https://terrabrasilis.dpi.inpe.br/"

},


clima:{

nome:"Dados meteorológicos",

site:
"https://www.gov.br/inmet/pt-br"

}


};



if(tema===""){


resultado.innerHTML =
`
<h3>Atenção</h3>

<p>
Escolha um tema para consultar.
</p>
`;

return;

}



resultado.innerHTML =

`

<h3>${links[tema].nome}</h3>


<p>
Clique abaixo para acessar dados oficiais:
</p>


<a href="${links[tema].site}"
target="_blank">

Acessar site do governo

</a>

`;

}
