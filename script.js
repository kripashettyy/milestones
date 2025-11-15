const mockPosts = [
    { id: 1, title: "The Best Fish Thali in Mangalore", author: "Rajesh K.", date: "Oct 1, 2025", category: "Cuisine", summary: "A culinary journey through the city's top spots for authentic coastal seafood.", tags: ["seafood", "foodie", "local"], content: `
        <p>Mangalore is a **paradise for seafood lovers**, and the Fish Thali is its crown jewel. The thali typically includes red boiled rice, rich fish curry (meen gassi), a vegetable side dish, and the star: a perfectly fried fish (rawa fry or tawa fry). We tried several places, but the tiny eatery near the harbour offered the most authentic experience, focusing on fresh catch of the day.</p>
        <h3 class="text-2xl font-bold mt-6 mb-3 text-gray-900">Must-Try Culinary Delights:</h3>
        <ul class="list-disc list-inside text-gray-700 ml-4 space-y-2">
            <li><strong>Anjal Fry (Kingfish):</strong> Always order the Kingfish. It’s worth the premium price for its texture and flavor.</li>
            <li><strong>Kori Rotti:</strong> Crispy wafers dipped in a spicy chicken curry. A true Tuluva delicacy.</li>
            <li><strong>Goli Baje:</strong> Soft, fluffy maida balls served with chutney—perfect for an evening snack.</li>
        </ul>
        <p class="mt-4">The use of local spices like **Byadagi chilli** gives the curry a distinct, fiery, yet balanced flavor. Don't forget to ask for a glass of solkadhi (kokum drink) to cool your palate!</p>
    ` },
    { id: 2, title: "Exploring the Ancient Kadri Manjunath Temple", author: "Priya M.", date: "Sep 15, 2025", category: "Culture", summary: "Discovering the history, architecture, and spiritual serenity of this 10th-century landmark.", tags: ["temple", "history", "spiritual"], content: `
        <p>Kadri Manjunath Temple, dedicated to Lord Manjunatha, is nestled amidst lush greenery and is a beacon of serenity in the city. Its history dates back to the **10th century**, making it one of the oldest temples in the region.</p>
        <h3 class="text-2xl font-bold mt-6 mb-3 text-gray-900">Architectural Highlights:</h3>
        <p>The temple's architecture is a blend of Hindu and Buddhist styles, evident in its bronze statues and stone carvings. The main attraction is the Lokeshwara statue, which is believed to be one of the finest bronze sculptures in India. The complex also houses nine sacred tanks (teerthas).</p>
        <p class="mt-4">It's a peaceful retreat and a testament to the city's rich spiritual heritage. Be sure to check the timings for the daily poojas for a full experience.</p>
    ` },
    { id: 3, title: "Surfing Waves at Panambur Beach", author: "Vikram N.", date: "Aug 20, 2025", category: "Beaches", summary: "Catching the perfect wave and enjoying the golden sands of the Arabian Sea near the port.", tags: ["beach", "watersports", "sunset"], content: `
        <p>Panambur Beach is Mangalore's most active beach, located close to the New Mangalore Port. It's not just for relaxing; it's a bustling hub for **water sports**! While the waves aren't huge, they are perfect for beginners learning to surf, with several local schools offering lessons.</p>
        <p>The beach is meticulously maintained and often hosts events like kite festivals and boat races. After a day of activities, the sunset view over the Arabian Sea is truly spectacular, painting the sky in fiery hues of orange and pink.</p>
        <h3 class="text-2xl font-bold mt-6 mb-3 text-gray-900">Pro Tip for Visitors:</h3>
        <p>Visit early in the morning for the best surfing conditions or late afternoon to catch the sunset and enjoy camel rides along the coast. Ensure you try the fresh coconut water sold by local vendors!</p>
    ` },
    { id: 4, title: "Hidden Waterfall Trek: Kudla's Monsoon Secret", author: "Diya A.", date: "July 5, 2025", category: "Hidden Gems", summary: "A challenging trek near Kudremukh leading to a stunning, seasonal cascade.", tags: ["trekking", "monsoon", "nature"], content: `
        <p>The Kudremukh region, just a short drive from Mangalore, hides several seasonal waterfalls that come alive during the monsoon. This particular trek is challenging but rewards you with an isolated, stunning cascade. Remember, this is a **monsoon secret**, so timing is everything!</p>
        <p class="mt-4">Always hire a local guide before attempting off-trail treks in the Western Ghats for safety and respect for the environment.</p>
    `}
];

const mockDestinations = [
    { id: 101, name: "St. Aloysius Chapel", overview: "The Sistine Chapel of India—known for its stunning interior frescoes painted by the Italian Jesuit Antonio Moscheni.", mapUrl: "https://maps.google.com/?q=St.+Aloysius+Chapel,+Mangalore", guide: "Asha Sharma" },
    { id: 102, name: "Pilikula Nisargadhama", overview: "A large eco-tourism project featuring a zoo, botanical garden, science center, and a traditional Tuluva Guthu Mane (heritage house).", mapUrl: "https://maps.google.com/?q=Pilikula+Nisargadhama", guide: "Girish Rao" },
    { id: 103, name: "Tannirbhavi Beach", overview: "A beautiful, less crowded alternative to Panambur, perfect for tranquil evening walks, relaxation, and lighthouse views.", mapUrl: "https://maps.google.com/?q=Tannirbhavi+Beach", guide: "Nisha V" },
    { id: 104, name: "Sultan Battery", overview: "A historical watchtower built by Tipu Sultan, offering panoramic views of the Gurupura river and the Arabian Sea.", mapUrl: "https://maps.google.com/?q=Sultan+Battery,+Mangalore", guide: "Asha Sharma" }
];

const mockGuides = [
    { id: 201, name: "Asha Sharma", expertise: "Culture, History, and Tulu Language", bio: "Asha is a retired history professor with a deep passion for Tuluva culture. She specializes in guiding visitors through temples and historical sites, offering personalized 3-day cultural tours. She speaks Tulu, Konkani, and English fluently.", posts: [mockPosts[1]], social: { twitter: "@AshaTravels", instagram: "@AshaKudla" }, photoUrl: "https://placehold.co/150x150/10b981/ffffff?text=Asha+S", reviews: ["Asha made the history come alive! Highly recommend.", "Excellent knowledge of the temples."] },
    { id: 202, name: "Girish Rao", expertise: "Local Cuisine and Hidden Beaches", bio: "Girish is a local foodie who knows every authentic, hidden spot in Kudla. If you want the best seafood, street food, or local sweets, he's your guide! His tours focus on gastronomical adventures and off-beat coastal trails.", posts: [mockPosts[0], mockPosts[3]], social: { twitter: "@GirishFoodie", instagram: "@KudlaEats" }, photoUrl: "https://placehold.co/150x150/fcd34d/1f2937?text=Girish+R", reviews: ["Girish found us the best fish thali I've ever had!", "Knows all the local secrets. A must-book for foodies."] },
    { id: 203, name: "Nisha V", expertise: "Photography Tours and Nature Trails", bio: "Nisha is an experienced nature photographer who leads tours to capture Mangalore's stunning coastal and forest landscapes. She knows the best spots for sunrise and sunset.", posts: [mockPosts[2]], social: { twitter: "@NishaLens", instagram: "@NishaClicks" }, photoUrl: "https://placehold.co/150x150/3b82f6/ffffff?text=Nisha+V", reviews: ["Nisha's spot for the sunset was incredible!", "Learned so much about composition and lighting."] },
];

const mockStories = [
    { id: 1, title: "The Day I Got Lost in the Market", content: "I took a wrong turn off Hampankatta and ended up in a massive spice market. The sensory overload was incredible! The smells of cardamom and cinnamon were overwhelming. A friendly vendor helped me navigate back out. 10/10 would get lost again.", user: "Traveler R", date: "Nov 5, 2025" },
    { id: 2, title: "My First Kori Rotti Experience", content: "I finally tried Kori Rotti, and I understand the hype. It's the perfect mix of crispy texture and spicy gravy. My shirt now has a permanent curry stain, but it was worth it.", user: "Foodie A", date: "Oct 28, 2025" },
    { id: 3, title: "Tannirbhavi Lighthouse View", content: "Hiked up to the Lighthouse at Tannirbhavi. The view of the port and the sea is absolutely breathtaking. Highly recommend going during the early morning.", user: "Anon Explorer", date: "Oct 20, 2025" },
];

let currentStories = [...mockStories]; // Mutable list for client-side storage
let storiesCount = currentStories.length;

const categories = [...new Set(mockPosts.map(p => p.category))];


const renderIcons = () => {
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
};

/**

 * @param {string} viewId The ID of the view section to show (e.g., 'home').
 */
window.showView = (viewId, itemId = null) => {
    const sections = document.querySelectorAll('.view-section');
    sections.forEach(sec => sec.style.display = 'none');

    const targetView = document.getElementById(`view-${viewId}`);
    if (targetView) {
        targetView.style.display = 'block';
        window.scrollTo({ top: 0, behavior: 'smooth' });

        // Call the appropriate renderer for the view
        if (viewId === 'home') renderHomePage();
        if (viewId === 'blog-list') renderBlogList();
        if (viewId === 'single-post' && itemId) renderSinglePost(parseInt(itemId));
        if (viewId === 'destinations-list') renderDestinationsList();
        if (viewId === 'single-destination' && itemId) renderSingleDestination(parseInt(itemId));
        if (viewId === 'guides-list') renderGuidesList();
        if (viewId === 'guide-profile' && itemId) renderGuideProfile(parseInt(itemId));
        if (viewId === 'travel-stories') renderTravelStories();
        if (viewId === 'dashboard') renderDashboard();
        
        renderIcons();
    }
};


const renderPostCard = (post) => `
    <article class="bg-white rounded-xl overflow-hidden shadow-lg card-glow">
        <img src="https://placehold.co/600x400/065f46/ffffff?text=${post.category.replace(/ /g, '+')}" alt="${post.title}" class="w-full h-52 object-cover transition duration-300 group-hover:scale-105">
        <div class="p-6 space-y-3">
            <span class="text-xs font-bold uppercase text-yellow-500">${post.category}</span>
            <h4 class="text-2xl font-bold text-gray-900 leading-snug">
                <a href="#" onclick="showView('single-post', ${post.id})" class="hover:text-orange-600 transition duration-150">${post.title}</a>
            </h4>
            <p class="text-gray-600 text-sm">${post.summary}</p>
            <div class="flex justify-between items-center pt-3 border-t text-sm text-gray-500">
                <span class="flex items-center"><span data-lucide="user" class="w-4 h-4 mr-1"></span> ${post.author}</span>
                <span class="flex items-center"><span data-lucide="calendar" class="w-4 h-4 mr-1"></span> ${post.date}</span>
            </div>
        </div>
    </article>
`;

const renderDestinationCard = (dest) => `
    <div class="bg-white rounded-xl overflow-hidden shadow-lg card-glow">
        <img src="https://placehold.co/400x250/fcd34d/1f2937?text=${dest.name.replace(/ /g, '+')}" alt="${dest.name}" class="w-full h-48 object-cover">
        <div class="p-5 space-y-3">
            <h4 class="text-xl font-bold text-gray-900 leading-snug">
                <a href="#" onclick="showView('single-destination', ${dest.id})" class="hover:text-orange-500 transition duration-150">${dest.name}</a>
            </h4>
            <p class="text-gray-600 text-sm">${dest.overview}</p>
            <div class="pt-2">
                <button onclick="showView('single-destination', ${dest.id})" class="text-orange-600 font-semibold text-sm flex items-center hover:underline">
                    View Full Guide <span data-lucide="map" class="w-4 h-4 ml-1"></span>
                </button>
            </div>
        </div>
    </div>
`;

const renderHomePage = () => {
    // Featured Posts (First 3 posts)
    const featuredContainer = document.getElementById('featured-posts-container');
    featuredContainer.innerHTML = mockPosts.slice(0, 3).map(renderPostCard).join('');

    // Popular Destinations (First 3 destinations)
    const destContainer = document.getElementById('popular-destinations-container');
    destContainer.innerHTML = mockDestinations.slice(0, 3).map(renderDestinationCard).join('');
};

const renderBlogList = (posts = mockPosts) => {
    const postsContainer = document.getElementById('blog-posts-container');
    postsContainer.innerHTML = posts.map(renderPostCard).join('');

    // Sidebar: Categories
    const categoriesList = document.getElementById('categories-list');
    categoriesList.innerHTML = categories.map(cat => `
        <li>
            <a href="#" onclick="filterPosts('${cat}')" class="flex justify-between items-center text-gray-700 hover:text-orange-600 transition duration-150 font-medium">
                ${cat} <span class="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded-full">(${mockPosts.filter(p => p.category === cat).length})</span>
            </a>
        </li>
    `).join('');

    // Sidebar: Recent Posts (Last 3)
    const recentPostsList = document.getElementById('recent-posts-list');
    recentPostsList.innerHTML = mockPosts.slice(0, 3).map(p => `
        <li class="border-b pb-3">
            <a href="#" onclick="showView('single-post', ${p.id})" class="hover:text-orange-600 text-gray-800 font-semibold leading-snug block">${p.title}</a>
            <p class="text-xs text-gray-500 mt-1">${p.date} in ${p.category}</p>
        </li>
    `).join('');

    renderIcons();
};

window.filterPosts = (category) => {
    const filterSelect = document.getElementById('post-category-filter');
    filterSelect.value = category; 
    const filtered = category ? mockPosts.filter(p => p.category === category) : mockPosts;
    renderBlogList(filtered);
};

const renderSinglePost = (postId) => {
    const post = mockPosts.find(p => p.id === postId);
    if (!post) {
        document.getElementById('single-post-content').innerHTML = `<p class="text-red-500">Post not found.</p>`;
        return;
    }

    document.getElementById('single-post-content').innerHTML = `
        <h2 class="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">${post.title}</h2>
        <div class="flex flex-wrap items-center space-x-4 text-gray-500 mb-8 border-b pb-4">
            <span class="flex items-center text-sm font-medium"><span data-lucide="user" class="w-4 h-4 mr-2"></span> By ${post.author}</span>
            <span class="flex items-center text-sm font-medium"><span data-lucide="calendar" class="w-4 h-4 mr-2"></span> ${post.date}</span>
            <span class="text-sm px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full font-bold uppercase">${post.category}</span>
        </div>
        <img src="https://placehold.co/1000x600/dc2626/ffffff?text=${post.title.replace(/ /g, '+')}" alt="${post.title}" class="w-full h-auto rounded-xl mb-10 shadow-lg">
        <div class="text-lg font-serif text-gray-700 leading-relaxed space-y-5">
            ${post.content}
        </div>
        <div class="mt-10 pt-6 border-t border-gray-200">
            <p class="text-sm font-semibold text-gray-600 flex flex-wrap items-center"><span data-lucide="hash" class="w-4 h-4 mr-2"></span>Tags: ${post.tags.map(tag => `<span class="inline-block bg-orange-100 rounded-full px-4 py-1 text-sm font-semibold text-orange-800 mr-2 mt-2">${tag}</span>`).join('')}</p>
        </div>
    `;
    renderIcons();
};

const renderDestinationsList = () => {
    const container = document.getElementById('destinations-container');
    container.innerHTML = mockDestinations.map(renderDestinationCard).join('');
    renderIcons();
};

const renderSingleDestination = (destId) => {
    const dest = mockDestinations.find(d => d.id === destId);
    // Find the guide by name, which is defined in the destination mock data
    const guide = mockGuides.find(g => g.name === dest.guide); 
    if (!dest) {
        document.getElementById('single-destination-content').innerHTML = `<p class="text-red-500">Destination not found.</p>`;
        return;
    }

    document.getElementById('single-destination-content').innerHTML = `
        <h2 class="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">${dest.name}</h2>
        <p class="text-xl text-orange-600 mb-6 font-semibold">${dest.overview}</p>
        
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <!-- Guide and Image -->
            <div class="lg:col-span-1 space-y-6">
                <img src="https://placehold.co/800x500/fcd34d/1f2937?text=${dest.name.replace(/ /g, '+')}" alt="${dest.name}" class="w-full h-auto rounded-xl shadow-lg">
                
                <div class="p-5 bg-gray-50 rounded-xl border border-gray-200">
                    <h3 class="text-xl font-bold mb-3 text-gray-900 flex items-center"><span data-lucide="user-check" class="w-5 h-5 mr-2 text-orange-600"></span> Local Expert</h3>
                    <p class="text-gray-700">Guide: <a href="#" onclick="showView('guide-profile', ${guide.id})" class="font-bold text-orange-600 hover:underline">${dest.guide}</a></p>
                    <p class="text-sm text-gray-500 mt-1">${guide.expertise}</p>
                    <button onclick="showView('guide-profile', ${guide.id})" class="mt-4 px-4 py-2 bg-yellow-400 text-gray-900 rounded-full text-sm font-semibold hover:bg-yellow-300 transition">Contact Now</button>
                </div>
            </div>
            
            <!-- Details and Map -->
            <div class="lg:col-span-2 space-y-8">
                <div>
                    <h3 class="text-3xl font-bold mb-4 text-gray-900 border-b pb-2">Detailed Guide & History</h3>
                    <p class="text-gray-700 leading-relaxed">This destination is famous for its unique blend of traditional charm and modern convenience. It is a must-see for first-time visitors to Kudla, offering a diverse range of activities from peaceful sightseeing to local market exploration. ${dest.name} is a cornerstone of the Tuluva landscape, reflecting centuries of trade and cultural exchange with the Arabian sea.</p>
                    
                    <h4 class="text-2xl font-bold mt-6 mb-3 text-gray-900">Essential Travel Tips</h4>
                    <ul class="space-y-2 text-gray-700 list-disc list-inside ml-4">
                        <li>**Best visited** during the winter months (Nov-Feb) for pleasant weather.</li>
                        <li>Wear light clothing and comfortable shoes for exploring.</li>
                        <li>Local transport (auto-rickshaws) are easily available; always confirm the fare beforehand.</li>
                        <li>Try the famous local ice-cream from a nearby parlor!</li>
                    </ul>
                </div>
                
                <div>
                    <h3 class="text-3xl font-bold mb-4 text-gray-900 border-b pb-2 flex items-center"><span data-lucide="map-pin" class="w-6 h-6 mr-2 text-red-500"></span> Location & Map</h3>
                    <iframe src="${dest.mapUrl}&output=embed" class="w-full h-96 rounded-xl border-4 border-gray-200 shadow-inner" allowfullscreen="" loading="lazy"></iframe>
                    <a href="${dest.mapUrl}" target="_blank" class="mt-4 text-orange-600 hover:text-orange-800 font-medium flex items-center hover:underline">
                        View full interactive map <span data-lucide="external-link" class="w-4 h-4 ml-1"></span>
                    </a>
                </div>
            </div>
        </div>
    `;
    renderIcons();
};

const renderGuidesList = () => {
    const container = document.getElementById('guides-container');
    container.innerHTML = mockGuides.map(guide => `
        <div class="bg-white p-6 rounded-2xl shadow-xl border-t-8 border-orange-500 text-center space-y-4 card-glow">
            <img src="${guide.photoUrl}" alt="${guide.name}" class="w-32 h-32 mx-auto rounded-full object-cover border-4 border-orange-500 shadow-lg transition duration-300 hover:scale-105">
            <h4 class="text-2xl font-bold text-gray-900">${guide.name}</h4>
            <p class="text-orange-600 font-semibold">${guide.expertise}</p>
            <p class="text-gray-600 text-sm italic">"${guide.bio.substring(0, 100)}..."</p>
            <div class="pt-4 flex justify-center space-x-3">
                <button onclick="showView('guide-profile', ${guide.id})" class="btn-primary px-5 py-2 rounded-full font-semibold text-sm">View Profile</button>
                <a href="mailto:kripashetty1982@gmail.com?subject=Guide+Request+for+${guide.name}" class="px-5 py-2 rounded-full font-semibold text-sm text-gray-700 border border-gray-300 hover:bg-gray-100 transition duration-150">
                    Email Guide
                </a>
            </div>
        </div>
    `).join('');
    renderIcons();
};

const renderGuideProfile = (guideId) => {
    const guide = mockGuides.find(g => g.id === guideId);
    if (!guide) {
        document.getElementById('guide-profile-content').innerHTML = `<p class="text-red-500">Guide not found.</p>`;
        return;
    }

    document.getElementById('guide-profile-content').innerHTML = `
        <div class="flex flex-col sm:flex-row items-center sm:items-start space-y-6 sm:space-y-0 sm:space-x-10 pb-8 border-b border-gray-200">
            <img src="${guide.photoUrl}" alt="${guide.name}" class="w-36 h-36 rounded-full object-cover border-6 border-orange-500 shadow-2xl">
            <div class="text-center sm:text-left">
                <h2 class="text-4xl font-extrabold text-gray-900">${guide.name}</h2>
                <p class="text-xl text-yellow-600 font-semibold mb-3">${guide.expertise}</p>
                <p class="text-gray-700 leading-relaxed max-w-lg">${guide.bio}</p>
                <div class="flex space-x-5 mt-4 justify-center sm:justify-start">
                    <a href="#" class="text-gray-500 hover:text-blue-500 flex items-center transition"><span data-lucide="twitter" class="w-6 h-6"></span></a>
                    <a href="#" class="text-gray-500 hover:text-pink-500 flex items-center transition"><span data-lucide="instagram" class="w-6 h-6"></span></a>
                </div>
            </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
            <!-- Recommendations -->
            <div>
                <h3 class="text-3xl font-bold text-gray-900 mb-6 border-b pb-2 flex items-center"><span data-lucide="star" class="w-6 h-6 mr-2 text-yellow-500"></span>Top Posts</h3>
                <div class="space-y-4">
                    ${guide.posts.map(post => `
                        <div class="bg-gray-50 p-4 rounded-xl border border-gray-200 hover:bg-gray-100 transition duration-150">
                            <h4 class="text-lg font-bold text-gray-900">${post.title}</h4>
                            <p class="text-sm text-gray-600">${post.summary.substring(0, 70)}...</p>
                            <a href="#" onclick="showView('single-post', ${post.id})" class="text-orange-600 text-sm font-semibold mt-2 block hover:underline">Read Now</a>
                        </div>
                    `).join('')}
                </div>
            </div>
            <!-- Feedback -->
            <div>
                <h3 class="text-3xl font-bold text-gray-900 mb-6 border-b pb-2 flex items-center"><span data-lucide="message-square" class="w-6 h-6 mr-2 text-orange-500"></span>Visitor Feedback</h3>
                <div class="space-y-4">
                    ${guide.reviews.map(review => `
                        <div class="bg-orange-50 p-4 rounded-xl border-l-4 border-orange-500 italic text-gray-700">
                            "${review}"
                        </div>
                    `).join('')}
                </div>
                <p class="mt-4 text-sm text-gray-500">Leave your feedback after hiring a guide via the contact option.</p>
            </div>
        </div>
    `;
    renderIcons();
};

// --- Travel Stories (Client-Side Mock Logic) ---

const renderTravelStories = () => {
    const storiesFeed = document.getElementById('stories-feed');
    const storiesCountEl = document.getElementById('story-count');
    storiesCountEl.textContent = storiesCount;
    
    let storiesHtml = currentStories.map(story => `
        <div class="bg-white p-6 rounded-xl shadow-md border-l-4 border-yellow-400 space-y-3 transition duration-200 hover:shadow-lg">
            <div class="flex justify-between items-start">
                <h4 class="text-2xl font-bold text-gray-900">${story.title}</h4>
                <!-- Mock delete button for visual completeness (does not persist data) -->
                <button onclick="deleteStoryMock(${story.id})" class="text-red-500 hover:text-red-700 text-sm font-medium flex items-center"><span data-lucide="trash-2" class="w-4 h-4 mr-1"></span> Delete</button>
            </div>
            <p class="text-sm text-gray-500">Shared by: <span class="font-semibold">${story.user}</span> on ${story.date}</p>
            <p class="text-gray-700 whitespace-pre-wrap leading-relaxed">${story.content}</p>
        </div>
    `).join('');

    storiesFeed.innerHTML = storiesHtml || '<p class="text-center p-8 text-gray-500 bg-white rounded-xl shadow-md">No stories shared yet. Be the first!</p>';
    renderIcons();
};

const submitTravelStory = () => {
    const titleInput = document.getElementById('story-title');
    const contentInput = document.getElementById('story-content');
    const title = titleInput.value.trim();
    const content = contentInput.value.trim();
    const submitButton = document.getElementById('submit-story-btn');

    if (!title || !content) {
        console.error('Please provide both a title and content for your story.');
        submitButton.textContent = 'Missing Fields';
        setTimeout(() => submitButton.textContent = 'Post Story', 1000);
        return;
    }

    // Mock data update
    const newId = Math.max(...currentStories.map(s => s.id), 0) + 1;
    const today = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

    currentStories.unshift({
        id: newId,
        title: title,
        content: content,
        user: "New User",
        date: today
    });
    storiesCount = currentStories.length;

    titleInput.value = '';
    contentInput.value = '';
    submitButton.textContent = 'Story Posted!';
    
    renderTravelStories(); // Re-render the list

    setTimeout(() => {
        submitButton.textContent = 'Post Story';
    }, 1500);
};
window.submitTravelStory = submitTravelStory;

const deleteStoryMock = (storyId) => {
    currentStories = currentStories.filter(story => story.id !== storyId);
    storiesCount = currentStories.length;
    renderTravelStories();
};
window.deleteStoryMock = deleteStoryMock;


const renderDashboard = () => {
    // The count here is hardcoded for the mock dashboard.
    document.getElementById('story-count').textContent = storiesCount;
}


// --- Initialization and Event Listeners ---

const initApp = () => {
    // Initial rendering of the home page content
    renderHomePage();
    
    // Set up the mobile menu toggle
    document.getElementById('mobile-menu-button').addEventListener('click', toggleMobileMenu);

    // Initial icon rendering
    renderIcons();
};

// Mobile Menu Toggle
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobile-menu');
    mobileMenu.classList.toggle('hidden');
    const buttonIcon = document.getElementById('mobile-menu-button').querySelector('svg');

    if (mobileMenu.classList.contains('hidden')) {
        // Menu hidden, show hamburger
        buttonIcon.outerHTML = `<svg class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7" /></svg>`;
    } else {
        // Menu visible, show close icon
        buttonIcon.outerHTML = `<svg class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>`;
    }
    renderIcons();
}
window.toggleMobileMenu = toggleMobileMenu; 


// Run initialization on load
window.onload = initApp;