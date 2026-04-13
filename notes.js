window.NOTES_DATA = {
  "home": [
    {
      "title": "Create the phone screen first",
      "body": "In Figma, click the blue <code>Design</code> file, press <code>F</code>, then choose an iPhone frame on the right. Build everything for this screen inside that frame."
    },
    {
      "title": "Make the top bar",
      "body": "Press <code>T</code> for text and type the app name. Press <code>R</code> to draw the small button on the right. Select both and use the top align tools so they sit on one row."
    },
    {
      "title": "Build one activity row",
      "body": "Use <code>O</code> for the profile circle, <code>T</code> for the two text lines, and <code>R</code> for the album art box. Once one row looks right, duplicate it instead of rebuilding it."
    },
    {
      "title": "Make the horizontal cards",
      "body": "Create one album card with a square image and two text lines. Then copy it several times and place them in one row. In Figma, this is easiest with <code>Shift + A</code> auto layout."
    },
    {
      "title": "Use this screen as a feed",
      "body": "Do not overcomplicate it. Home is just stacked sections: Recent Activity, Your Top Rated, Friends Are Listening To, Recommended For You."
    },
    {
      "title": "Add a You Recently Rated section",
      "body": "Duplicate the horizontal card row from Your Top Rated and place it between that section and Friends Are Listening To."
    }
  ],
  "discover": [
    {
      "title": "Build the search row",
      "body": "Press <code>R</code> to make the search box, then add text inside with <code>T</code>. Next to it, draw a smaller rounded rectangle for the Search button."
    },
    {
      "title": "Make the Songs / Albums / Artists pills",
      "body": "Draw one rounded rectangle pill, add text, then duplicate it. Change the fill color on the selected one so your friend can show an active state."
    },
    {
      "title": "Make genre and mood chips",
      "body": "Use small rounded rectangles for each chip. Type labels like Indie, Pop, Rap, Late Night, Driving. None need to be highlighted by default."
    },
    {
      "title": "Use a list for Global Top Rated",
      "body": "Do not use a chart. Make one list item with song title, subtitle, and a cover square on the right, then duplicate it."
    },
    {
      "title": "Prototype the chip clicks later",
      "body": "Once the screens exist, click the <code>Prototype</code> tab in Figma and drag the blue node from a chip to its destination screen."
    }
  ],
  "genre": [
    {
      "title": "Reuse the Discover layout pieces",
      "body": "The genre page is mostly a hero card, two list sections, and a row of artist chips. Duplicate pieces from Discover instead of starting over."
    },
    {
      "title": "Make the hero card",
      "body": "Draw one large rounded rectangle, add a small eyebrow label, a larger title, and one paragraph. Change the text for each genre."
    },
    {
      "title": "Create one list card and duplicate it",
      "body": "Each song row can be built from one image box and two lines of text. Duplicate the same component for Top Rated and Trending."
    },
    {
      "title": "Add a relationship section",
      "body": "Under the main genre lists, add a small section called <code>Your Relationship with this Genre</code>. Reuse the same activity row component from Home, but change the text to songs you rated and when."
    },
    {
      "title": "Add friends activity",
      "body": "Under the relationship section, reuse the Home activity rows again and label the section <code>Friends Activity</code>."
    }
  ],
  "mood": [
    {
      "title": "Copy the genre page first",
      "body": "This page can be built by duplicating the genre page frame, then changing the text and section labels."
    },
    {
      "title": "Left sidebar Mood opens an example page",
      "body": "If you want the left navigation to preview a mood screen, link it to one example mood frame first, then link the mood chips from Discover to the other mood frames in Prototype mode."
    },
    {
      "title": "Add a relationship section",
      "body": "Under the mood lists, add <code>Your Relationship with this Mood</code>. Use the same activity row component from Home so you do not create a new pattern unnecessarily."
    },
    {
      "title": "Use Top Rated and Trending instead of People Like You",
      "body": "Duplicate the list section so the mood page has <code>Top Rated</code> and <code>Trending</code>, similar to the genre page."
    },
    {
      "title": "Add friends activity",
      "body": "Under the relationship section, add a <code>Friends Activity</code> section using the same activity row component from Home."
    }
  ],
  "song": [
    {
      "title": "Start with the hero row",
      "body": "Create the album cover with <code>R</code>, then add artist and album text beside it. Keep them aligned horizontally."
    },
    {
      "title": "Build the rating block as 3 rows",
      "body": "Make one rounded rectangle card. Inside it, create three stacked rows: Your Rating, Friends Avg, Global Rating. Add a thin divider line between rows."
    },
    {
      "title": "Add the Rate button",
      "body": "Draw a small rounded rectangle button to the right of Your Rating. Label it Rate. Under the rating text, add a tiny line like <code>Rated 2 hrs ago</code>."
    },
    {
      "title": "Make one friend review row",
      "body": "Use a small profile photo, two text lines, and a rating on the right. Duplicate for each friend review."
    },
    {
      "title": "Connect songs in Prototype mode",
      "body": "After all song screens exist, go to <code>Prototype</code> in Figma and link each song card to its matching song screen."
    },
    {
      "title": "Make the rating popup with a modal frame",
      "body": "Create a hidden frame for the Rate popup with star buttons, a text area, and a Save button. In Figma Prototype mode, connect the Rate button to open this popup as an overlay."
    },
    {
      "title": "Show your comment under Your Rating",
      "body": "Add one extra line of muted text under the rating date for the user's own review comment."
    },
    {
      "title": "Remove the extra notes card",
      "body": "You can delete the extra explanatory card under the rating block. The rating block and friend reviews already carry the page."
    }
  ],
  "friends": [
    {
      "title": "Make the search area roomy",
      "body": "Create one row with the search box and Search button. Put the Add Friend button on its own row underneath so the top row does not feel cramped."
    },
    {
      "title": "Build the filter pills",
      "body": "Make All Friends, Most Aligned, and Least Aligned as rounded pills. Duplicate one base pill three times."
    },
    {
      "title": "Create one friend row component",
      "body": "Each friend row needs: circular profile image, name, small metadata line, and a match pill on the right. Make one, then duplicate it."
    },
    {
      "title": "Use the row as a clickable prototype object",
      "body": "In Figma Prototype mode, link the whole friend row to the Friend Profile screen."
    },
    {
      "title": "Add Discover People",
      "body": "Under the friend list, duplicate one or two friend rows and relabel the section as <code>Discover People</code> so users can add new friends."
    }
  ],
  "friend-profile": [
    {
      "title": "Build the top profile card first",
      "body": "Use one rounded rectangle card, then place the profile image, handle, and tagline inside it. This keeps the screen from feeling loose."
    },
    {
      "title": "Make the stats row",
      "body": "Create three small cards side by side: Avg Rating, Top Genre, Top Mood. Duplicate one card and just change the text."
    },
    {
      "title": "Use two content sections for comparison",
      "body": "Create one horizontal song-card row for Songs You Agree On, then a stacked list for Songs You Disagree On."
    },
    {
      "title": "Add Recent Activity last",
      "body": "Copy the same activity row from the Home screen so the design stays consistent."
    },
    {
      "title": "Prototype from the Friends list",
      "body": "Link a friend row on the Friends screen to this frame. Then add a back button here that links back to Friends."
    },
    {
      "title": "Add Follow / Unfollow",
      "body": "Place a rounded button in the top-right of the friend profile header. Label it <code>Follow</code> or <code>Unfollow</code> so the action is obvious."
    },
    {
      "title": "Show song count in the stats area",
      "body": "Add a fourth stat card called <code>Songs Rated</code>. Duplicate one of the three existing stat cards instead of making a new style."
    },
    {
      "title": "Make shared ground and tension match visually",
      "body": "Use the same card style for both sections. Show two star rows inside each card: one for <code>You</code> and one for <code>Them</code>."
    }
  ],
  "profile": [
    {
      "title": "Duplicate the Friend Profile frame",
      "body": "The easiest method is to copy the Friend Profile screen, then rename it and replace the text with your own profile content."
    },
    {
      "title": "Keep Recent History",
      "body": "Use the same activity row component from Home. This is a strong reuse point and keeps the app visually consistent."
    },
    {
      "title": "Use a top-rated row at the bottom",
      "body": "Copy the horizontal album card row from Home and relabel it for Your Top Rated."
    },
    {
      "title": "Show your total songs rated",
      "body": "Add a fourth stat card to your own profile called <code>Songs Rated</code>. Duplicate the stat card component from the friend profile for consistency."
    }
  ]
};