
const pokemonList = document.getElementById('pokemonList');
const loadMoreButton = document.getElementById('loadMoreButton');
let offset = 0;
const limit = 10;
const maxRecords = 151;

const closeMenuButton = document.getElementById('closeMenuButton');
const pokemonInformationSection = document.getElementById('pokemon-information');
const contentDiv = document.getElementById('content');

function loadPokemonItems(offset, limit) {
	pokeApi.getPokemons(offset, limit).then((pokemons = []) => {
		pokemonList.innerHTML += pokemons.map((pokemon) => `
			<li class="pokemon ${pokemon.type}" onclick="showPokemonDetails(${pokemon.number})">
				<span class="number">#${pokemon.number}</span>
				<span class="name">${pokemon.name}</span>
				<div class="detail">
					<ol class="types">
						${pokemon.types.map((type) => `<li class="type ${pokemon.type}">${type}</li>`).join('')}
					</ol>
					<img src="${pokemon.photo}" 
						alt="${pokemon.name}">
				</div>
			</li>
		`).join('');
	});
}

loadPokemonItems(offset, limit)

loadMoreButton.addEventListener('click', () => {
	offset += limit;

	const qtdRecordNextPage = offset + limit;

	if (qtdRecordNextPage >= maxRecords) {
		const newLimit = maxRecords - offset;
		loadPokemonItems(offset, newLimit);

		loadMoreButton.parentElement.removeChild(loadMoreButton);
		return
	} else {
		loadPokemonItems(offset, limit);
	}

	
})

let scrollPosition = 0;

closeMenuButton.addEventListener('click', () => {
	document.body.classList.remove("menu-open");
	document.body.style.top = "";
	window.scrollTo(0, scrollPosition);

	pokemonInformationSection.style.display = 'none';
})

const hpValueSpan = document.getElementById("hp-value");
const atkValueSpan = document.getElementById("atk-value");
const defValueSpan = document.getElementById("def-value");
const spatkValueSpan = document.getElementById("spatk-value");
const spdefValueSpan = document.getElementById("spdef-value");
const spdValueSpan = document.getElementById("spd-value");

const hpProg = document.getElementById("hp-prog");
const atkProg = document.getElementById("atk-prog");
const defProg = document.getElementById("def-prog");
const spatkProg = document.getElementById("spatk-prog");
const spdefProg = document.getElementById("spdef-prog");
const spdProg = document.getElementById("spd-prog");

const pokeImage = document.getElementById("poke-image");
const pokeName = document.getElementById("poke-name");
const pokeTypes = document.getElementById("poke-types");

function showPokemonDetails(number) {
	scrollPosition = window.scrollY;
	document.body.style.top = `-${scrollPosition}px`;
	document.body.classList.add("menu-open");

	

	pokeApi.getPokemonByNumber(number)
		.then((pokemon) => {
			pokeName.innerHTML = `${pokemon.name}`;
			pokeImage.src = `${pokemon.photo}`;
			pokeTypes.innerHTML = `${pokemon.types.map((type) => `<li class="type ${type}">${type}</li>`).join('')}`;
			hpValueSpan.innerHTML = `${pokemon.hp}`;
			atkValueSpan.innerHTML = `${pokemon.atk}`;
			defValueSpan.innerHTML = `${pokemon.def}`;
			spatkValueSpan.innerHTML = `${pokemon.spatk}`;
			spdefValueSpan.innerHTML = `${pokemon.spdef}`;
			spdValueSpan.innerHTML = `${pokemon.spd}`;

			hpProg.innerHTML = `<div class="info-progress ${pokemon.type}" style="width: ${pokemon.hp > 100 ? 100 : pokemon.hp}%"></div>`
			atkProg.innerHTML = `<div class="info-progress ${pokemon.type}" style="width: ${pokemon.atk > 100 ? 100 : pokemon.atk}%"></div>`
			defProg.innerHTML = `<div class="info-progress ${pokemon.type}" style="width: ${pokemon.def > 100 ? 100 : pokemon.def}%"></div>`
			spatkProg.innerHTML = `<div class="info-progress ${pokemon.type}" style="width: ${pokemon.spatk > 100 ? 100 : pokemon.spatk}%"></div>`
			spdefProg.innerHTML = `<div class="info-progress ${pokemon.type}" style="width: ${pokemon.spdef > 100 ? 100 : pokemon.spdef}%"></div>`
			spdProg.innerHTML = `<div class="info-progress ${pokemon.type}" style="width: ${pokemon.spd > 100 ? 100 : pokemon.spd}%"></div>`
		})
		.then(() => pokemonInformationSection.style.display = 'flex');

	
}