const script = document.createElement("script");

script.src = "https://cdn.jsdelivr.net/npm/marked/marked.min.js";

document.head.appendChild(script);

var references = [];

function displaySearchResults(data) {
	references = data.references || []; 

	const relatedArticlesContainer = document.getElementById('related-articles-container');
	const toggleContainer = document.getElementById('toggle-container');
	
	const summaryContent = document.getElementById('summary-content');
	
	document.querySelector('.card-footer').style.display = 'none';

	summaryContent.innerHTML = marked.parse(data.summary);

	if (references.length == 0) {
		document.querySelector('.card-footer').style.display = 'none';
		toggleContainer.style.display = 'none';
	}
	else {
		toggleContainer.style.display = 'block';
	}

	references.forEach(reference => {
		const liElement = document.createElement('li');

		const icon = document.createElement('span');

		icon.classList.add('ai-icon');

		const relatedLink = document.createElement('a');

		relatedLink.href = `${reference.friendlyUrlPath}`;
		relatedLink.textContent = `${reference.name}`;

		liElement.appendChild(icon);
		liElement.appendChild(relatedLink);
		
		relatedArticlesContainer.appendChild(liElement);
	});

	learnAICard.style.display = 'block';
}

const fetchSearchResults = async () => {
	try {
		const urlSearchParams = new URLSearchParams(window.location.search);

		const query = urlSearchParams.get('q');

		if(query === null || query === undefined || query === '') {
			learnAICard.style.display = 'none';
			return;
		}

		fetch(`https://liferaylearnetcspringboot2-exte5a2learn-extprd.lfr.cloud/rag/search?question=${encodeURIComponent(query)}`)
			.then(response => response.json())
			.then(data => {
				displaySearchResults(data);
			});
	}
	catch (error) {
		console.error('Error fetching search results:', error);
		summaryContent.innerHTML = '<p>Error loading results. Please check the API URL or server status.</p>';
		relatedArticles.innerHTML = '';
		document.querySelector('.card-footer').style.display = 'none';
	}
}

function toggleCard() {
	const content = document.getElementById('mainContent');
	const collapsed = content.classList.toggle('collapsed');
	const toggleContainer = document.getElementById('toggle-container');

	if (references.length == 0) {
		toggleContainer.style.display = 'none';
	}
	else {
		toggleContainer.style.display = 'block';
	}

	var cardBody = document.querySelector('.card-body p');

	if (collapsed) {
		toggleButton.textContent = 'Show More';

		if(cardBody) {
			cardBody.style.marginBottom = '0';
		}

		document.querySelector('.card-footer').style.display = 'none';

	} else {
		toggleButton.textContent = 'Show Less';

		if(cardBody) {
			cardBody.style.marginBottom = '15px';
		}

		document.querySelector('.card-footer').style.display = 'block';
	}
}

const learnAICard = document.querySelector('.learn-ai-card');
const toggleButton = document.querySelector('.toggle-button');

if (toggleButton) {
	toggleButton.addEventListener('click', toggleCard);
}

toggleCard();
fetchSearchResults();