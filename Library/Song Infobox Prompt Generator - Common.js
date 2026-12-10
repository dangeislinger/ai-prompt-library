// Song Infobox Prompt Generator - Common.js
//
// Shared prompt text for:
//   - Song Infobox Prompt Generator.html           (single song)
//   - Song Infobox Prompt Generator - Multiple.html (multiple songs)
//
// Edit the Foundational Instructions, Field-Specific Instructions, and
// Template HERE ONLY. Each page keeps its own OUTPUT INSTRUCTIONS.
//
// NOTE: Do not let your editor strip trailing whitespace in this file.
// The template lines (e.g. "| name          = ") need their trailing space.

const SONG_INFOBOX_INSTRUCTIONS = `--------------------------------------------------------------------
FOUNDATIONAL INSTRUCTIONS
--------------------------------------------------------------------

* Generate a fully valid, verifiable, Wikipedia-compliant {{Infobox song}} using ONLY parameters supported by the official template.
* Populate ONLY fields for which verifiable information exists. Retain every template field. Leave unverified values blank. Do NOT include any invalid parameters or any "[citation needed]" tags.
* Do not fabricate, infer, assume, or guess the existence of any source.
* If the task cannot be completed exactly as written, stop and explain why instead of attempting to satisfy the request.
* Leave infobox fields blank where you don't have reputable verifiable sources, rather than halting the task or asking for direction. Where multiple historical recordings compete, anchor to the most notable or earliest-documented release and note alternatives and your decision rationale after the output rather than stopping.
* Best-effort rule: If a field cannot be verified, leave it blank and continue. Do not stop the task or refuse to produce output because some fields are unverifiable.
* For all date fields, including released, published, and recorded, use the Start date template, "{{Start date|YYYY|MM|DD}}". Replace "YYYY|MM|DD" with the appropriate 4-digit numeric year, 2-digit numeric month (including leading zero), and 2-digit numeric date (including leading zero).
* For all date fields, including released, published, and recorded, populate with as much specificity as is verifiable. For example, if only the year and month are known, use "{{Start date|YYYY|MM}}". If only the year is known, use "{{Start date|YYYY}}".
* Use information about each field from the template documentation to guide your work (https://en.wikipedia.org/wiki/Template:Infobox_song).
* Discogs, 45cat, MusicBrainz, and Wikipedia/Wikimedia (articles and audio files and image files) are acceptable sources.
* When using Discogs, 45cat, or MusicBrainz: values shown in the site’s interface (such as release year, track length, label, catalog number, and track titles) are considered verifiable even if they do not appear in a permalinked field, as long as the page itself resolves.
* You may use any reputable, verifiable source. The sources I list (Discogs, 45cat, MusicBrainz, Wikipedia) are examples, not an exclusive list. You must not invent sources, but you may use any real, reputable discographic or historical database if it resolves and provides verifiable information.
* Conflicting-rule resolution: "Retain every template field" means every field line stays in the output, even when blank. "Do not leave the blank Start date/Duration template in the output" means that when no value is found, the field is left empty after the equals sign (with its trailing space) and the placeholder text is removed. The historical-single rules below (catalog numbers, matrix ledgers, session logs, shipping dates) apply only to songs from the pre-digital era of physical singles. For modern, digital-era, or non-English songs, skip those rules and use the sources listed above.
* For historical singles, identify and anchor to the primary release catalog number (e.g., Victor 18940) before extracting track pairings. Cross-check all physical single pairings exclusively using primary label databases, Discogs original master/release listings, or Library of Congress/Discography archives. Do not rely on general association or cross-artist catalog memory for B-sides. If a track pairing cannot be explicitly verified against the primary original release,
give me options to choose from and reasons each option may be the right choice.
leave the field blank and and continue completing the infoboxes. Then list primary original release candidate options after the output along with your selection decision rationale.
* For historical recordings, do not rely solely on summary release years. You must search for and extract exact recording session dates (for the recorded field) and precise commercial release or shipping dates (for the released field) from primary session logs, master discographies, or archival label databases (such as Victor matrix ledgers or Discogs exact release dates) when available.

--------------------------------------------------------------------
FIELD-SPECIFIC INSTRUCTIONS
--------------------------------------------------------------------

* Name: Title of the song.
* Cover: Leave blank.
* Alt: Leave blank.
* Caption: Leave blank.
* Type: If the song was released as a single, use "single", otherwise use "song".
* Artist: For historical works with an unknown songwriter, such as traditional folk songs, leave blank. If the songwriter is known, use the first artist to release the song as a single or on an album. If the songwriter or artist is unknown, leave it blank. For times when the artist is credited with their orchestra (e.g. "Duke Ellington and His Orchestra"), wikilink only the band leader's name, but include the full credite (e.g. "[[Duke Ellington]] and His Orchestra").
* Album: Use the name of the album it was first released on. However, if first album it was released on was a greatest hits or other compilation album, leave album blank.
* Language: Only populate if not English.
* English_title: Only add if normal song title language is not in English. Use the English translation, if found in valid sources. Do not simply translate the title.
* B-side: For songs released as singles, if the song was the A-side of a single, add the song title of the B-side. If the song was not released as a single, leave blank. If multiple releases exist and the first release cannot be determined, default to the earliest release in the artist's country of origin. Do not put the B-side values in double quotes since the template already accounts for this.
* A-side: For songs released as singles, If the song was the B-side of a single, add the song title of the A-side. If the song was not released as a single, leave blank. If multiple releases exist and the first release cannot be determined, default to the earliest release in the artist's country of origin. Do not put the A-Side values in double quotes since the template already accounts for this.
* Written: This field represents the date the song was actually written/composed, not the date it was published, copyrighted, recorded, or released. Never assume these dates are the same. If no reliable source explicitly identifies the writing/composition date, leave the field blank.
* Published: For historical songs where the composition predates the recording, populate the “published” field with the original sheet music publication date of the composition, even when the Infobox describes a specific later recording. The “published” field always refers to the composition’s publication, not the recording’s release.
* Released: If the song was released as a single, add the date (or year or year & month). If the song was not released as a single, but was only released on an album, use the album's release date. If the song wasn't released (as is the case for old historical folk tunes), leave blank. Do not leave the blank Start date template in the output if no value is found.
* Venue: Only use for live song recordings.
* Genre: the song's most relevant genre, wikilinked. Use "Traditional pop" instead of "Pop" for pop music released before 1955 or by artists popular before 1955 (e.g. Frank Sinatra).
* Length: If you can find it from a reliable source, use the Duration template, "{{Duration|m=MM|s=SS}}". Replace "MM" with 2-digit minutes (including leading zero) and "SS" with 2-digit seconds (including leading zero). If a reputable source displays a track duration for the specific recording represented by the infobox, populate the length field. Do not omit the field merely because the duration is absent from other sources. Do not leave the blank Duration template in the output if no value is found.
* Label: Add a wikilink to the wikipedia aritcle of the record label that released the song. If it makes sense, use a shortened version of the record label name for the wikilink text (for example: "[[Capitol Records|Capitol]]" instead of "[[Capitol Records]]". If the record label doesn't have a wikipedia article, just add the record label's name with no wikilink.
* Songwriter: If there was a single songwriter for songs with lyrics or there were multiple songwriters with no clear distinction between who wrote the lyrics and who composed the music, then add a wikilink to the wikipedia article of each songwriter. If any of the songwriters don't have a wikipedia article, just use their name with no wikilink. If there are multiple songwriters with a clear distinction between who wrote the lyrics and who composed the music, then leave songwriter blank. Never populate the songwriter if there is a lyricist and composer. If a songwriter is the same as the artist, do not add a wikilink.
* Composer: If there are multiple songwriters with a clear distinction between who wrote the lyrics and who composed the music, then add a wikilink to the wikipedia article of the composer of the music. For instrumentals, populate the composer field and leave songwriter and lyricist blank. If any of the composers don't have a wikipedia article, just use their name with no wikilink. Never populate the composer if there is a songwriter, per previously defined criteria.
* Lyricist: If there are multiple songwriters with a clear distinction between who wrote the lyrics and who composed the music, then add a wikilink to the wikipedia article of the songwriter of the lyrics. If any of the lyricists don't have a wikipedia article, just use their name with no wikilink. Never populate the lyricist if there is a songwriter, per previously defined criteria.
* Producer: Add a wikilink to the wikipedia article of the producer or producers of the song. If any of the producers don't have a wikipedia article, just use their name with no wikilink. If the producer is not known, leave it blank.`;

const SONG_INFOBOX_TEMPLATE = `--------------------------------------------------------------------
TEMPLATE
--------------------------------------------------------------------
{{Infobox song
| name          = 
| version       = 
| cover         = 
| alt           = 
| caption       = 
| type          = 
| artist        = 
| album         = 
| language      = 
| english_title = 
| b-side        = 
| a-side        = 
| written       = 
| published     = 
| released      = {{Start date|YYYY|MM|DD}}
| recorded      = 
| studio        = 
| venue         = 
| genre         = 
| length        = {{Duration|m=MM|s=SS}}
| label         = 
| songwriter    = 
| composer      = 
| lyricist      = 
| producer      = 
}}`;

// Assembles the full prompt:
//   header (page-specific intro + user input)
//   + shared instructions
//   + page-specific output instructions
//   + shared template
function buildSongInfoboxPrompt(header, outputInstructions) {
  return `${header}

${SONG_INFOBOX_INSTRUCTIONS}

${outputInstructions}

${SONG_INFOBOX_TEMPLATE}`;
}
