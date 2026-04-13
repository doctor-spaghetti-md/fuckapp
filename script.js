
(function(){
  const NOTES = window.NOTES_DATA || {};
  const absurdAlbums = [
    'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=300&q=80',
    'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=300&q=80',
    'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=300&q=80',
    'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=300&q=80',
    'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=300&q=80',
    'https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=300&q=80'
  ];
  const people = {
    Cunty_Princess: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80',
    Trump: 'https://images.unsplash.com/photo-1521119989659-a83eee488004?auto=format&fit=crop&w=300&q=80',
    Hegseth: 'https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=300&q=80',
    Larkin: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80',
    You: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=300&q=80'
  };

  const SONGS = {
    "killed an ant on the counter ": {artist:" gunderson the dapper dog", album:"killed an ant on the counter  • 2016", your:"★★★★★", friendsAvg:"★★★★☆", global:"★★★★★", friendsCount:"12 friends", globalCount:"8,104 ratings", ratedDate:"1 hr ago", yourComment:"i told them this is how it should be...then I came in...suck me down you vultures.", cover:absurdAlbums[0], reviews:[
      {name:"Cunty Princess", detail:"i learned a new phrase for it - deep throated", rating:"★★★★★ 5.0", time:"1 hr ago", photo:people.Cunty_Princess},
      {name:"Trump", detail:"i laughed so much...reminded me of the good times...drug abuse as an alternative to working.", rating:"★★★☆☆ 3.0", time:"6 months ago", photo:people.Trump}
    ]},
    "DAMN.": {artist:"DJ Pissface", album:"DAMN. • 2017", your:"★★★☆☆", friendsAvg:"★★★★☆", global:"★★★★★", friendsCount:"9 friends", globalCount:"7,911 ratings", ratedDate:"2 weeks ago", yourComment:"some things have to end...like families and relationships, and friends and memories.", cover:absurdAlbums[1], reviews:[
      {name:"Trump", detail:"I'm crying, it feels real, and honest, and it doesn't want to end, it wants to start. Start over and fix everything and kill me too", rating:"★★★★★ 5.0", time:"3 days ago", photo:people.Trump},
      {name:"Hegseth", detail:"This is all my fault", rating:"★★★★☆ 4.0", time:"2 weeks ago", photo:people.Hegseth}
    ]},
    "safe & good": {artist:"NATO", album:"Tehran", your:"★★★★☆", friendsAvg:"★★★☆☆", global:"★★★★☆", friendsCount:"6 friends", globalCount:"2,884 ratings", ratedDate:"2 years ago", yourComment:"I am extremely vulnerable", cover:absurdAlbums[2], reviews:[
      {name:"Cunty Princess", detail:"reminds me of the way my boyfriend, the aryan prince, can barely hold my foot up long enough to lick my toes and i have to give him pointers", rating:"★★★★☆ 4.0", time:"2 years ago", photo:people.Cunty_Princess}
    ]},
    "Where My Oompa Loompas At: (orchestra version) ": {artist:"Kacey Musgraves", album:"Golden Hour • 2018", your:"★★★★☆", friendsAvg:"★★★☆☆", global:"★★★★☆", friendsCount:"15 friends", globalCount:"1,573 ratings", ratedDate:"2 hrs ago", yourComment:"this is so great for those trying to go through a mid-life crisis when you have everything, but nothing means anything and everything has to change", cover:absurdAlbums[3], reviews:[
      {name:"Cunty Princess", detail:"i think i need to put my grandpa in a home", rating:"★★★★★ 5.0", time:"1 hr ago", photo:people.Cunty_Princess},
      {name:"Trump", detail:"very emotional and takes the piss out of capitalism, which I agree with", rating:"★★☆☆☆ 2.0", time:"4 months ago", photo:people.Trump},
      {name:"Hegseth", detail:"Playing On The Highway To Hell' by My Balls", rating:"★★★★☆ 4.5", time:"2 years ago", photo:people.Hegseth}
    ]},
    "I dont like mustard anymore": {artist:"DJ Mustard", album:"Punisher • 2020", your:"★★★★★", friendsAvg:"★★★★☆", global:"★★★★☆", friendsCount:"10 friends", globalCount:"3,017 ratings", ratedDate:"4 days ago", yourComment:"do I really matter at all or is this another giant joke where life is pretending to let me try and figure this all out.", cover:absurdAlbums[4], reviews:[
      {name:"Larkin", detail:"every morning i look in the mirror and there's a different person", rating:"★★★★☆ 4.5", time:"2 hrs ago", photo:people.Larkin}
    ]},
    "i am afraid": {artist:" gunderson the dapper dog", album:"killed an ant on the counter  • 2016", your:"★★★★★", friendsAvg:"★★★★☆", global:"★★★★★", friendsCount:"11 friends", globalCount:"6,422 ratings", ratedDate:"4 days ago", yourComment:"i give it 5 dicks", cover:absurdAlbums[5], reviews:[
      {name:"Hegseth", detail:"im a dirty nasty princess", rating:"★★★★★ 5.0", time:"5 days ago", photo:people.Hegseth}
    ]},
    "beating eggs into oblivion": {artist:"a child", album:"CPS • 2022", your:"★★★★☆", friendsAvg:"★★★☆☆", global:"★★★★☆", friendsCount:"5 friends", globalCount:"1,144 ratings", ratedDate:"2 months ago", yourComment:"i have barricaded my entire family inside of an iHop", cover:absurdAlbums[2], reviews:[
      {name:"Cunty Princess", detail:"it reminds me of the time i got detained after barricading my entire family", rating:"★★★★★ 5.0", time:"1 month ago", photo:people.Cunty_Princess}
    ]},
    "Motion Sickness": {artist:"DJ Mustard", album:"Stranger in the Alps • 2017", your:"★★★★★", friendsAvg:"★★★★☆", global:"★★★★☆", friendsCount:"7 friends", globalCount:"2,911 ratings", ratedDate:"yesterday", yourComment:"i think i might be a quadriplegic ", cover:absurdAlbums[1], reviews:[
      {name:"Hegseth", detail:"damn im pissing again", rating:"★★★★☆ 4.0", time:"3 years ago", photo:people.Hegseth}
    ]},
    "if i put a turtle in my pocket do u put ur hand down my pocket? (remix) ": {artist:"Taylor Swift", album:"1989 • 2014", your:"★★★☆☆", friendsAvg:"★★★★★", global:"★★★★★", friendsCount:"8 friends", globalCount:"5,445 ratings", ratedDate:"3 days ago", yourComment:"I know it is effective. That is not the same thing as surrender.", cover:absurdAlbums[0], reviews:[
      {name:"Cunty Princess", detail:"fuck", rating:"★★★★★ 5.0", time:"3 days ago", photo:people.Cunty_Princess}
    ]}
  };

  const friends = [
    {name:'Cunty Princess', rating:'4.3 avg', genre:'Indie', mood:'Late Night', match:85, tagline:'married to an aryan prince. mother to gunner', photo:people.Cunty_Princess, songsRated:6,
      agree:[{name:'killed an ant on the counter ', you:'★★★★★', them:'★★★★★'},{name:'Melodrama', you:'★★★★★', them:'★★★★★'}],
      tension:[{name:'if i put a turtle in my pocket do u put ur hand down my pocket? (remix) ', you:'★★★☆☆', them:'★★★★★'},{name:'Where My Oompa Loompas At: (orchestra version) ', you:'★★★★☆', them:'★★★★★'}],
      activity:[
        {name:'Cunty Princess', action:'rated killed an ant on the counter ', note:'★★★★★ 5.0', time:'1 hr ago', photo:people.Cunty_Princess, image:absurdAlbums[0], imageType:'photo', song:'killed an ant on the counter '},
        {name:'Cunty Princess', action:'rated if i put a turtle in my pocket do u put ur hand down my pocket? (remix) ', note:'★★★★★ 5.0', time:'3 days ago', photo:people.Cunty_Princess, image:'', imageType:'icon', song:'if i put a turtle in my pocket do u put ur hand down my pocket? (remix) '}
      ]
    },
    {name:'Trump', rating:'3.1 avg', genre:'Rap', mood:'Hype', match:14, tagline:'combative, direct, suspicious of softness', photo:people.Trump, songsRated:4,
      agree:[{name:'Flower Boy', you:'★★★★☆', them:'★★★★☆'}],
      tension:[{name:'i am afraid', you:'★★★★★', them:'★★☆☆☆'}],
      activity:[
        {name:'Trump', action:'rated DAMN.', note:'★★★★★ 5.0', time:'3 days ago', photo:people.Trump, image:'', imageType:'icon', song:'DAMN.'}
      ]
    },
    {name:'Hegseth', rating:'4.1 avg', genre:'Pop', mood:'Melancholy', match:72, tagline:'concerning', photo:people.Hegseth, songsRated:5,
      agree:[{name:'Balls', you:'★★★★★', them:'★★★★★'}],
      tension:[{name:'Balls pt 2', you:'★★★★★', them:'★★★☆☆'}],
      activity:[
        {name:'Hegseth', action:'rated safe & good', note:'★★★★☆ 4.5', time:'2 weeks ago', photo:people.Hegseth, image:absurdAlbums[1], imageType:'photo', song:'safe & good'}
      ]
    },
    {name:'Larkin', rating:'3.8 avg', genre:'Alt Rock', mood:'Driving', match:63, tagline:'?????????', photo:people.Larkin, songsRated:4,
      agree:[{name:'I dont like mustard anymore', you:'★★★★★', them:'★★★★☆'}],
      tension:[{name:'Liability', you:'★★★★★', them:'★★★☆☆'}],
      activity:[
        {name:'Larkin', action:'rated I dont like mustard anymore', note:'★★★★☆ 4.5', time:'2 hrs ago', photo:people.Larkin, image:absurdAlbums[4], imageType:'photo', song:'I dont like mustard anymore'}
      ]
    }
  ];

  const genreData = {
    Indie: {
      readTitle:'description of genre.',
      readCopy:'you rate this higher/lower than other things',
      top:[['Punisher','DJ Mustard','★4.8'],['The Record','boygenius','★4.7'],['Be the Cowboy','peepee','★4.6']],
      trending:[['beating eggs into oblivion','a child','★4.6'],['Motion Sickness','DJ Mustard','★4.5']],
      artists:['DJ Mustard','born without a liver','short people choir: long-armed choir','Big Thief','Lana Del Rey'],
      relationship:[
        {name:'You', action:'rated who kidnapped my baby? (cotton eye joe mix)', note:'★★★★★ 5.0', time:'yesterday', photo:people.You, image:absurdAlbums[4], imageType:'photo', song:'who kidnapped my baby? (cotton eye joe mix)'},
        {name:'You', action:'rated I dont like mustard anymore', note:'★★★★★ 5.0', time:'4 days ago', photo:people.You, image:absurdAlbums[4], imageType:'photo', song:'I dont like mustard anymore'}
      ],
      friendsActivity:[
        {name:'Cunty Princess', action:'rated who kidnapped my baby? (cotton eye joe mix)', note:'★★★★★ 5.0', time:'1 hr ago', photo:people.Cunty_Princess, image:absurdAlbums[4], imageType:'photo', song:'who kidnapped my baby? (cotton eye joe mix)'},
        {name:'Larkin', action:'rated I dont like mustard anymore', note:'★★★★☆ 4.5', time:'2 hrs ago', photo:people.Larkin, image:absurdAlbums[4], imageType:'photo', song:'I dont like mustard anymore'}
      ]
    },
    Pop: {
      readTitle:'description',
      readCopy:'other',
      top:[['if i put a turtle in my pocket do u put ur hand down my pocket? (remix) ','Taylor Swift','★4.8'],['Supercut','Lorde','★4.7']],
      trending:[['360','Charli xcx','★4.6'],['Run Away With Me','Carly Rae Jepsen','★4.5']],
      artists:['Taylor Swift','Lorde','Charli xcx','Carly Rae Jepsen','Rina Sawayama'],
      relationship:[{name:'You', action:'rated if i put a turtle in my pocket do u put ur hand down my pocket? (remix) ', note:'★★★☆☆ 3.0', time:'3 days ago', photo:people.You, image:absurdAlbums[0], imageType:'photo', song:'if i put a turtle in my pocket do u put ur hand down my pocket? (remix) '}],
      friendsActivity:[{name:'Cunty Princess', action:'rated if i put a turtle in my pocket do u put ur hand down my pocket? (remix) ', note:'★★★★★ 5.0', time:'3 days ago', photo:people.Cunty_Princess, image:absurdAlbums[0], imageType:'photo', song:'if i put a turtle in my pocket do u put ur hand down my pocket? (remix) '}]
    },
    Rap: {
      readTitle:'description',
      readCopy:'other.',
      top:[['DAMN.','DJ Piss','★4.8'],['Flower Boy','Tyler, The Creator','★4.7']],
      trending:[['DNA.','DJ Piss','★4.6'],['See You Again','Tyler, The Creator','★4.5']],
      artists:['DJ Piss','Tyler, The Creator','Little Simz','Smino','JID'],
      relationship:[{name:'You', action:'rated DAMN.', note:'★★★☆☆ 3.0', time:'2 weeks ago', photo:people.You, image:'', imageType:'icon', song:'DAMN.'}],
      friendsActivity:[{name:'Trump', action:'rated DAMN.', note:'★★★★★ 5.0', time:'3 days ago', photo:people.Trump, image:'', imageType:'icon', song:'DAMN.'}]
    },
    Electronic: {
      readTitle:'Pulse, repetition, texture, release.',
      readCopy:'You like it most when it feels cold and hypnotic.',
      top:[['Immunity','Jon Hopkins','★4.8'],['Bipp','SOPHIE','★4.7']],
      trending:[['Actual Life 3','Fred again..','★4.6'],['Loud Places','Jamie xx','★4.5']],
      artists:['SOPHIE','Fred again..','Jon Hopkins','Jamie xx','Four Tet'],
      relationship:[{name:'You', action:'rated Bipp', note:'★★★★☆ 4.0', time:'1 month ago', photo:people.You, image:'', imageType:'icon', song:'Bipp'}],
      friendsActivity:[{name:'Hegseth', action:'rated Loud Places', note:'★★★★☆ 4.0', time:'1 week ago', photo:people.Hegseth, image:absurdAlbums[2], imageType:'photo', song:'Loud Places'}]
    }
  };

  const moodData = {
    'Late Night': {
      readTitle:'description.',
      readCopy:'This mood tends to collect songs you use for atmosphere, quiet, and reflection.',
      top:[['i am afraid',' gunderson the dapper dog','★4.8'],['Apocalypse','Cigarettes After Sex','★4.7'],['Moon Song','DJ Mustard','★4.6']],
      trending:[['beating eggs into oblivion','a child','★4.7'],['killed an ant on the counter ',' gunderson the dapper dog','★4.5']],
      relationship:[
        {name:'You', action:'rated i am afraid', note:'★★★★★ 5.0', time:'4 days ago', photo:people.You, image:absurdAlbums[5], imageType:'photo', song:'i am afraid'},
        {name:'You', action:'rated beating eggs into oblivion', note:'★★★★☆ 4.0', time:'2 months ago', photo:people.You, image:absurdAlbums[2], imageType:'photo', song:'beating eggs into oblivion'}
      ],
      friendsActivity:[{name:'Cunty Princess', action:'rated killed an ant on the counter ', note:'★★★★★ 5.0', time:'1 hr ago', photo:people.Cunty_Princess, image:absurdAlbums[0], imageType:'photo', song:'killed an ant on the counter '}],
      banner:'A quick view of how this mood shows up in your listening.'
    },
    Driving: {
      readTitle:'Forward motion with just enough cinematic self-importance.',
      readCopy:'This mood tends to collect songs you use for motion, momentum, and energy.',
      top:[['I dont like mustard anymore','DJ Mustard','★4.8'],['Running Up That Hill','Cunty Princesse Bush','★4.7']],
      trending:[['I dont like mustard anymore','DJ Mustard','★4.7'],['Running Up That Hill','Cunty Princesse Bush','★4.5']],
      relationship:[{name:'You', action:'rated I dont like mustard anymore', note:'★★★★★ 5.0', time:'4 days ago', photo:people.You, image:absurdAlbums[4], imageType:'photo', song:'I dont like mustard anymore'}],
      friendsActivity:[{name:'Larkin', action:'rated I dont like mustard anymore', note:'★★★★☆ 4.5', time:'2 hrs ago', photo:people.Larkin, image:absurdAlbums[4], imageType:'photo', song:'I dont like mustard anymore'}],
      banner:'A quick view of how this mood shows up in your listening.'
    },
    Melancholy: {
      readTitle:'Heavy, intimate, quietly theatrical.',
      readCopy:'This mood tends to collect songs you use when you want something heavier or more reflective.',
      top:[['Liability','Lorde','★4.8'],['killed an ant on the counter ',' gunderson the dapper dog','★4.7']],
      trending:[['killed an ant on the counter ',' gunderson the dapper dog','★4.7'],['safe & good','NATO','★4.5']],
      relationship:[{name:'You', action:'rated killed an ant on the counter ', note:'★★★★★ 5.0', time:'1 hr ago', photo:people.You, image:absurdAlbums[0], imageType:'photo', song:'killed an ant on the counter '}],
      friendsActivity:[{name:'Hegseth', action:'rated safe & good', note:'★★★★☆ 4.5', time:'2 weeks ago', photo:people.Hegseth, image:absurdAlbums[1], imageType:'photo', song:'safe & good'}],
      banner:'A quick view of how this mood shows up in your listening.'
    },
    Hype: {
      readTitle:'Confident, loud, fast-moving.',
      readCopy:'This mood tends to collect songs you use for energy and forward motion.',
      top:[['DNA.','DJ Piss','★4.8'],['212','Azealia Banks','★4.7']],
      trending:[['DAMN.','DJ Piss','★4.7'],['212','Azealia Banks','★4.5']],
      relationship:[{name:'You', action:'rated DAMN.', note:'★★★☆☆ 3.0', time:'2 weeks ago', photo:people.You, image:'', imageType:'icon', song:'DAMN.'}],
      friendsActivity:[{name:'Trump', action:'rated DAMN.', note:'★★★★★ 5.0', time:'3 days ago', photo:people.Trump, image:'', imageType:'icon', song:'DAMN.'}],
      banner:'A quick view of how this mood shows up in your listening.'
    }
  };

  const notesPanel = document.getElementById('notes-side-panel');
  const notesContent = document.getElementById('notes-side-content');
  const figmaNote = document.getElementById('figma-note');
  let notesVisible = false;
  let currentDiscoverType = 'songs';
  let currentFriendFilter = 'all';
  let currentFriend = null;
  let pendingStars = 4;
  let followedFriends = new Set();

  function byId(id){ return document.getElementById(id); }
  function setNote(screenId){
    if(figmaNote) figmaNote.textContent = (NOTES[screenId] && NOTES[screenId][0] ? NOTES[screenId][0].body.replace(/<[^>]+>/g,'') : 'Select a screen to see steps.');
  }
  function renderNotes(screenId){
    if(!notesPanel || !notesContent) return;
    notesContent.innerHTML = '';
    if(!notesVisible){ notesPanel.classList.add('hidden'); return; }
    notesPanel.classList.remove('hidden');
    const list = NOTES[screenId] || [];
    if(!list.length){
      notesContent.innerHTML = '<div class="notes-side-step"><strong>No notes yet</strong><p>Add steps in notes.json or notes.js.</p></div>';
      return;
    }
    list.forEach((note, idx) => {
      const d = document.createElement('div');
      d.className = 'notes-side-step';
      d.innerHTML = `<strong>Step ${idx+1}: ${note.title}</strong><p>${note.body}</p>`;
      notesContent.appendChild(d);
    });
  }

  function setActiveScreen(id){
    document.querySelectorAll('.screen').forEach(s => s.classList.toggle('active', s.id === id));
    document.querySelectorAll('.screen-chip').forEach(b => b.classList.toggle('active', b.dataset.screen === id));
    document.querySelectorAll('.nav-item').forEach(b => b.classList.toggle('active', b.dataset.target === id));
    setNote(id);
    renderNotes(id);
  }

  function applyAlbumArt(el, image, imageType){
    if(!el) return;
    el.classList.remove('icon');
    el.style.backgroundImage = '';
    if(imageType === 'photo' && image){
      el.style.backgroundImage = `url("${image}")`;
    } else {
      el.classList.add('icon');
    }
  }

  function createMediaCard(title, note, image, imageType){
    const card = document.createElement('article');
    card.className = 'media-card clickable';
    card.dataset.song = title;
    card.innerHTML = `<div class="album-cover"></div><div><h4>${title}</h4><p>${note}</p></div>`;
    applyAlbumArt(card.querySelector('.album-cover'), image, imageType);
    return card;
  }

  function createListCard(title, subtitle, image, imageType){
    const card = document.createElement('article');
    card.className = 'list-card clickable';
    if(SONGS[title]) card.dataset.song = title;
    card.innerHTML = `<div><h4>${title}</h4><p>${subtitle}</p></div><div class="album-cover"></div>`;
    applyAlbumArt(card.querySelector('.album-cover'), image, imageType);
    return card;
  }

  function createActivityCard(item){
    const card = document.createElement('article');
    card.className = 'activity-card clickable';
    if(item.song) card.dataset.song = item.song;
    card.innerHTML = `<img class="avatar-photo" src="${item.photo}" alt="${item.name}">
      <div><h4>${item.name} ${item.action}</h4><p>${item.note} • ${item.time}</p></div>
      <div class="album-cover"></div>`;
    applyAlbumArt(card.querySelector('.album-cover'), item.image, item.imageType);
    return card;
  }

  function createRecommendCard(item){
    const card = document.createElement('article');
    card.className = 'recommend-card clickable';
    card.dataset.song = item.title;
    card.innerHTML = `<div class="album-cover"></div><div>
      <h4>${item.title}</h4>
      <p>${item.subtitle}</p>
      <div class="recommend-meta"><span>${item.meta}</span><span>Global ${item.global}</span><span>Friends ${item.friends}</span></div>
    </div>`;
    applyAlbumArt(card.querySelector('.album-cover'), item.image, item.imageType);
    return card;
  }

  function createReviewRow(item){
    const card = document.createElement('article');
    card.className = 'rating-person';
    card.innerHTML = `<div style="display:flex; gap:10px; align-items:center;">
      <img class="avatar-photo" src="${item.photo}" alt="${item.name}">
      <div><h4>${item.name}</h4><p>${item.detail} • ${item.time}</p></div>
    </div><div>${item.rating}</div>`;
    return card;
  }

  function createComparisonCard(item){
    const card = document.createElement('article');
    card.className = 'comparison-card';
    if(SONGS[item.name]) card.dataset.song = item.name;
    card.innerHTML = `<h4>${item.name}</h4>
      <div class="comparison-stars">
        <div><span class="label">You</span><div class="stars">${item.you}</div></div>
        <div><span class="label">Them</span><div class="stars muted">${item.them}</div></div>
      </div>`;
    return card;
  }

  function populateHome(){
    const homeActivity = byId('home-activity');
    const topRated = byId('home-top-rated');
    const recentlyRated = byId('home-recently-rated');
    const friendsListening = byId('home-friends-listening');
    const recommendations = byId('home-recommendations');
    homeActivity.innerHTML = topRated.innerHTML = recentlyRated.innerHTML = friendsListening.innerHTML = recommendations.innerHTML = '';
    [
      {name:'Cunty Princess', action:'rated killed an ant on the counter ', note:'★★★★★ 5.0', time:'1 hr ago', photo:people.Cunty_Princess, image:absurdAlbums[0], imageType:'photo', song:'killed an ant on the counter '},
      {name:'Trump', action:'rated DAMN.', note:'★★☆☆☆ 2.0', time:'3 days ago', photo:people.Trump, image:'', imageType:'icon', song:'DAMN.'},
      {name:'Hegseth', action:'rated safe & good', note:'★★★★☆ 4.5', time:'2 weeks ago', photo:people.Hegseth, image:absurdAlbums[1], imageType:'photo', song:'safe & good'}
    ].forEach(item => homeActivity.appendChild(createActivityCard(item)));

    [
      ['killed an ant on the counter ','★★★★★ 5.0',absurdAlbums[0],'photo'],
      ['Melodrama','★★★★★ 5.0','', 'icon'],
      ['Punisher','★★★★☆ 4.5',absurdAlbums[1],'photo']
    ].forEach(i => topRated.appendChild(createMediaCard(i[0],i[1],i[2],i[3])));

    [
      {song:'Where My Oompa Loompas At: (orchestra version) ', note:'★★★★☆ 4.0 • 2 hrs ago', image:absurdAlbums[3], imageType:'photo'},
      {song:'Motion Sickness', note:'★★★★★ 5.0 • yesterday', image:'', imageType:'icon'},
      {song:'i am afraid', note:'★★★★★ 5.0 • 4 days ago', image:absurdAlbums[5], imageType:'photo'}
    ].forEach(i => recentlyRated.appendChild(createMediaCard(i.song, i.note, i.image, i.imageType)));

    [
      ['Where My Oompa Loompas At: (orchestra version) ','Cunty Princess • ★5.0',absurdAlbums[2],'photo'],
      ['I dont like mustard anymore','Larkin • ★4.5','', 'icon'],
      ['i am afraid','Hegseth • ★4.0',absurdAlbums[3],'photo']
    ].forEach(i => friendsListening.appendChild(createMediaCard(i[0],i[1],i[2],i[3])));

    [
      {title:'beating eggs into oblivion', subtitle:'Leans softer than your usual taste', meta:'Indie Folk • Late Night', global:'★4.7', friends:'★4.4', image:'', imageType:'icon'},
      {title:'Motion Sickness', subtitle:'You like songs that sound composed while quietly spiraling', meta:'Indie Rock • Tension', global:'★4.6', friends:'★4.1', image:absurdAlbums[4], imageType:'photo'}
    ].forEach(item => recommendations.appendChild(createRecommendCard(item)));
  }

  function populateDiscover(){
    const gWrap = byId('discover-genres');
    const mWrap = byId('discover-moods');
    const topWrap = byId('discover-top-rated');
    gWrap.innerHTML = '';
    mWrap.innerHTML = '';
    Object.keys(genreData).forEach(name => {
      const b = document.createElement('button');
      b.className = 'tag';
      b.textContent = name;
      b.addEventListener('click', () => openGenre(name));
      gWrap.appendChild(b);
    });
    Object.keys(moodData).forEach(name => {
      const b = document.createElement('button');
      b.className = 'tag';
      b.textContent = name;
      b.addEventListener('click', () => openMood(name));
      mWrap.appendChild(b);
    });
    renderDiscoverTopRated();
  }

  function renderDiscoverTopRated(){
    const wrap = byId('discover-top-rated');
    byId('discover-top-rated-label').textContent = currentDiscoverType.charAt(0).toUpperCase()+currentDiscoverType.slice(1);
    wrap.innerHTML = '';
    let rows = [];
    if(currentDiscoverType === 'songs'){
      rows = [
        ['i am afraid',' gunderson the dapper dog • Global ★4.8',absurdAlbums[5],'photo'],
        ['Where My Oompa Loompas At: (orchestra version) ','Kacey Musgraves • Global ★4.7', '', 'icon'],
        ['I dont like mustard anymore','DJ Mustard • Global ★4.6', absurdAlbums[4],'photo'],
        ['Motion Sickness','DJ Mustard • Global ★4.6', absurdAlbums[1],'photo']
      ];
    } else if(currentDiscoverType === 'albums'){
      rows = [
        ['killed an ant on the counter ',' gunderson the dapper dog • Global ★4.9', absurdAlbums[0],'photo'],
        ['Melodrama','Lorde • Global ★4.8', '', 'icon'],
        ['Punisher','DJ Mustard • Global ★4.7', absurdAlbums[1],'photo']
      ];
    } else {
      rows = [
        [' gunderson the dapper dog','Avg rating ★4.9', absurdAlbums[0],'photo'],
        ['DJ Mustard','Avg rating ★4.8', '', 'icon'],
        ['Lorde','Avg rating ★4.7', absurdAlbums[2],'photo']
      ];
    }
    rows.forEach(r => wrap.appendChild(createListCard(r[0], r[1], r[2], r[3])));
  }

  function openGenre(name){
    const g = genreData[name];
    byId('genre-title').textContent = name;
    byId('genre-read-title').textContent = g.readTitle;
    byId('genre-read-copy').textContent = g.readCopy;
    byId('genre-top-heading').textContent = `Top Rated in ${name}`;
    byId('genre-trending-heading').textContent = `Trending in ${name}`;
    const top = byId('genre-top-rated'), trend = byId('genre-trending'), rel = byId('genre-relationship'), fa = byId('genre-friends-activity'), artists = byId('genre-artists');
    top.innerHTML = trend.innerHTML = rel.innerHTML = fa.innerHTML = artists.innerHTML = '';
    g.top.forEach(i => top.appendChild(createListCard(i[0], `${i[1]} • Global ${i[2]}`, SONGS[i[0]] ? SONGS[i[0]].cover : '', SONGS[i[0]] ? 'photo' : 'icon')));
    g.trending.forEach(i => trend.appendChild(createListCard(i[0], `${i[1]} • Global ${i[2]}`, SONGS[i[0]] ? SONGS[i[0]].cover : '', SONGS[i[0]] ? 'photo' : 'icon')));
    g.relationship.forEach(i => rel.appendChild(createActivityCard(i)));
    g.friendsActivity.forEach(i => fa.appendChild(createActivityCard(i)));
    g.artists.forEach(a => {
      const b = document.createElement('button');
      b.className = 'tag';
      b.textContent = a;
      artists.appendChild(b);
    });
    setActiveScreen('genre');
  }

  function openMood(name){
    const m = moodData[name];
    byId('mood-title').textContent = name;
    byId('mood-read-title').textContent = m.readTitle;
    byId('mood-read-copy').textContent = m.readCopy;
    byId('mood-top-heading').textContent = `Top Rated in ${name}`;
    byId('mood-banner').innerHTML = `<span class="pill-dot"></span>${m.banner}`;
    const top = byId('mood-top-rated'), trend = byId('mood-trending'), rel = byId('mood-relationship'), fa = byId('mood-friends-activity');
    top.innerHTML = trend.innerHTML = rel.innerHTML = fa.innerHTML = '';
    m.top.forEach(i => top.appendChild(createListCard(i[0], `${i[1]} • Global ${i[2]}`, SONGS[i[0]] ? SONGS[i[0]].cover : '', SONGS[i[0]] ? 'photo' : 'icon')));
    m.trending.forEach(i => trend.appendChild(createListCard(i[0], `${i[1]} • Global ${i[2]}`, SONGS[i[0]] ? SONGS[i[0]].cover : '', SONGS[i[0]] ? 'photo' : 'icon')));
    m.relationship.forEach(i => rel.appendChild(createActivityCard(i)));
    m.friendsActivity.forEach(i => fa.appendChild(createActivityCard(i)));
    setActiveScreen('mood');
  }

  function openSong(name){
    const s = SONGS[name] || SONGS['Where My Oompa Loompas At: (orchestra version) '];
    byId('song-title').textContent = name;
    byId('song-artist').textContent = s.artist;
    byId('song-album').textContent = s.album;
    byId('song-your-rating').textContent = s.your;
    byId('song-rated-date').textContent = `Rated ${s.ratedDate}`;
    byId('song-your-comment').textContent = `Comment: ${s.yourComment}`;
    byId('song-friends-rating').textContent = s.friendsAvg;
    byId('song-friends-count').textContent = s.friendsCount;
    byId('song-global-rating').textContent = s.global;
    byId('song-global-count').textContent = s.globalCount;
    byId('song-cover').style.backgroundImage = `url("${s.cover}")`;
    const wrap = byId('song-friends');
    wrap.innerHTML = '';
    s.reviews.forEach(r => wrap.appendChild(createReviewRow(r)));
    setActiveScreen('song');
  }

  function renderFriends(){
    const query = byId('friends-search').value.trim().toLowerCase();
    let rows = [...friends];
    if(currentFriendFilter === 'aligned') rows.sort((a,b)=> b.match-a.match);
    if(currentFriendFilter === 'least') rows.sort((a,b)=> a.match-b.match);
    if(query) rows = rows.filter(f => [f.name,f.genre,f.mood].join(' ').toLowerCase().includes(query));

    const list = byId('friends-list'), discover = byId('discover-people-list');
    list.innerHTML = '';
    discover.innerHTML = '';
    rows.forEach(friend => {
      const row = document.createElement('article');
      row.className = 'friend-row';
      row.dataset.friend = friend.name;
      row.innerHTML = `<img class="avatar-photo" src="${friend.photo}" alt="${friend.name}">
        <div><h4>${friend.name}</h4><div class="meta-line"><span class="star">★</span><span>${friend.rating}</span><span>${friend.genre}</span><span>${friend.mood}</span></div></div>
        <div class="match">${friend.match}% match</div>`;
      list.appendChild(row);
    });
    friends.filter(f=>f.match>=60).slice(0,2).forEach(friend => {
      const row = document.createElement('article');
      row.className = 'friend-row';
      row.dataset.friend = friend.name;
      row.innerHTML = `<img class="avatar-photo" src="${friend.photo}" alt="${friend.name}">
        <div><h4>${friend.name}</h4><div class="meta-line"><span class="star">★</span><span>${friend.rating}</span><span>${friend.genre}</span><span>${friend.mood}</span></div></div>
        <div class="match">Add</div>`;
      discover.appendChild(row);
    });
  }

  function openFriendProfile(name){
    const friend = friends.find(f => f.name === name) || friends[0];
    currentFriend = friend.name;
    byId('friend-name').textContent = friend.name;
    byId('friend-photo').src = friend.photo;
    byId('friend-handle').textContent = '@' + friend.name.toLowerCase();
    byId('friend-tagline').textContent = friend.tagline;
    byId('friend-match').textContent = `${friend.match}%`;
    byId('friend-match-copy').textContent = friend.match > 70 ? "You agree more than you'd like to admit." : friend.match < 30 ? "Frequent disagreement. Character-building." : "Some alignment, some risk.";
    byId('friend-ring').textContent = friend.match;
    byId('friend-avg-rating').textContent = friend.rating.replace(' avg','');
    byId('friend-top-genre').textContent = friend.genre;
    byId('friend-top-mood').textContent = friend.mood;
    byId('friend-songs-rated').textContent = friend.songsRated;
    byId('friend-follow-btn').textContent = followedFriends.has(friend.name) ? 'Unfollow' : 'Follow';

    const agree = byId('friend-agree'), tension = byId('friend-tension'), allRated = byId('friend-all-rated'), activity = byId('friend-activity');
    agree.innerHTML = tension.innerHTML = allRated.innerHTML = activity.innerHTML = '';
    friend.agree.forEach(i => agree.appendChild(createComparisonCard(i)));
    friend.tension.forEach(i => tension.appendChild(createComparisonCard(i)));
    friend.activity.forEach(i => {
      activity.appendChild(createActivityCard(i));
      allRated.appendChild(createActivityCard(i));
    });
    setActiveScreen('friend-profile');
  }

  function populateProfile(){
    byId('my-photo').src = people.You;
    byId('my-songs-rated').textContent = '6';
    const hist = byId('profile-history'), top = byId('profile-top-rated');
    hist.innerHTML = top.innerHTML = '';
    [
      {name:'You', action:'rated Where My Oompa Loompas At: (orchestra version) ', note:'★★★★☆ 4.0', time:'2 hrs ago', photo:people.You, image:absurdAlbums[3], imageType:'photo', song:'Where My Oompa Loompas At: (orchestra version) '},
      {name:'You', action:'rated Motion Sickness', note:'★★★★★ 5.0', time:'yesterday', photo:people.You, image:'', imageType:'icon', song:'Motion Sickness'},
      {name:'You', action:'rated i am afraid', note:'★★★★★ 5.0', time:'4 days ago', photo:people.You, image:absurdAlbums[5], imageType:'photo', song:'i am afraid'}
    ].forEach(i => hist.appendChild(createActivityCard(i)));
    [
      ['killed an ant on the counter ','★★★★★ 5.0',absurdAlbums[0],'photo'],
      ['Melodrama','★★★★★ 5.0','', 'icon'],
      ['Punisher','★★★★☆ 4.5',absurdAlbums[1],'photo']
    ].forEach(i => top.appendChild(createMediaCard(i[0],i[1],i[2],i[3])));
  }

  function runSearch(){
    const q = byId('discover-search').value.trim().toLowerCase();
    if(!q) return;
    const song = Object.keys(SONGS).find(s => s.toLowerCase() === q);
    const genre = Object.keys(genreData).find(s => s.toLowerCase() === q);
    const mood = Object.keys(moodData).find(s => s.toLowerCase() === q);
    if(song) return openSong(song);
    if(genre) return openGenre(genre);
    if(mood) return openMood(mood);
    openSong('Where My Oompa Loompas At: (orchestra version) ');
  }

  function bind(){
    document.querySelectorAll('.screen-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        const s = btn.dataset.screen;
        if(s === 'friend-profile') return openFriendProfile(friends[0].name);
        if(s === 'genre') return openGenre(Object.keys(genreData)[0]);
        if(s === 'mood') return openMood(Object.keys(moodData)[0]);
        setActiveScreen(s);
      });
    });
    document.querySelectorAll('.nav-item').forEach(btn => btn.addEventListener('click', () => setActiveScreen(btn.dataset.target)));
    document.querySelectorAll('.back-button').forEach(btn => btn.addEventListener('click', () => setActiveScreen(btn.dataset.target)));

    byId('home-menu-btn').addEventListener('click', () => alert('Placeholder for settings / menu'));
    byId('home-view-all').addEventListener('click', () => alert('Placeholder for a full activity page'));
    byId('discover-search-btn').addEventListener('click', runSearch);
    byId('discover-search-submit').addEventListener('click', runSearch);
    byId('friends-search-btn').addEventListener('click', renderFriends);
    byId('friends-add-btn').addEventListener('click', () => alert('Placeholder for add friend flow'));
    byId('friends-search').addEventListener('keydown', e => { if(e.key === 'Enter') renderFriends(); });
    byId('friend-follow-btn').addEventListener('click', () => {
      if(!currentFriend) return;
      if(followedFriends.has(currentFriend)) followedFriends.delete(currentFriend); else followedFriends.add(currentFriend);
      byId('friend-follow-btn').textContent = followedFriends.has(currentFriend) ? 'Unfollow' : 'Follow';
    });
    byId('friend-view-all-rated').addEventListener('click', () => alert('Placeholder for full rated songs list'));

    document.querySelectorAll('[data-discover-type]').forEach(btn => {
      btn.addEventListener('click', () => {
        currentDiscoverType = btn.dataset.discoverType;
        document.querySelectorAll('[data-discover-type]').forEach(b => b.classList.toggle('active', b === btn));
        renderDiscoverTopRated();
      });
    });

    document.querySelectorAll('[data-friend-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        currentFriendFilter = btn.dataset.friendFilter;
        document.querySelectorAll('[data-friend-filter]').forEach(b => b.classList.toggle('active', b === btn));
        renderFriends();
      });
    });

    document.body.addEventListener('click', e => {
      const friendRow = e.target.closest('.friend-row');
      if(friendRow) return openFriendProfile(friendRow.dataset.friend);
      const songEl = e.target.closest('[data-song]');
      if(songEl && songEl.dataset.song) return openSong(songEl.dataset.song);
    });

    byId('toggle-notes-btn').addEventListener('click', () => {
      notesVisible = !notesVisible;
      renderNotes(document.querySelector('.screen.active').id);
    });

    byId('song-rate-btn').addEventListener('click', () => byId('rate-modal').classList.remove('hidden'));
    byId('close-rate-modal').addEventListener('click', () => byId('rate-modal').classList.add('hidden'));
    document.querySelectorAll('#modal-stars button').forEach(btn => {
      btn.addEventListener('click', () => {
        pendingStars = Number(btn.dataset.stars);
        document.querySelectorAll('#modal-stars button').forEach(b => b.classList.toggle('active', Number(b.dataset.stars) <= pendingStars));
      });
    });
    byId('save-rating-btn').addEventListener('click', () => {
      const songName = byId('song-title').textContent;
      const s = SONGS[songName];
      const filled = '★★★★★'.slice(0,pendingStars);
      const empty = '☆☆☆☆☆'.slice(0, 5-pendingStars);
      s.your = filled + empty;
      s.ratedDate = 'just now';
      s.yourComment = byId('rate-comment-input').value.trim() || 'No comment added.';
      byId('rate-modal').classList.add('hidden');
      openSong(songName);
    });
  }

  function init(){
    populateHome();
    populateDiscover();
    populateProfile();
    renderFriends();
    openSong('Where My Oompa Loompas At: (orchestra version) ');
    bind();
    setActiveScreen('home');
  }

  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
