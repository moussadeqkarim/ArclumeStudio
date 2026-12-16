# Vorellia Studio

Run **python -m http.server 5188 --bind 127.0.0.1 --directory dist** from the repository root. Open http://127.0.0.1:5188/studio/ or http://127.0.0.1:5188/studio/?project=pace. No build, paid services or runtime packages required. Netlify's existing dist directory serves studio/index.html. Do not use a file URL for ES modules.

## Adding a project

Edit dist/studio/projects.js. Insert an object in the projects array before the final map. The array order supplies a default order. Use a unique lowercase slug with hyphens. Use existing category and industry spelling. Only mark work as commissioned with permission. Example:

```js
{
  id:'linen', slug:'linen', title:'Linen', category:['Branding','Social'],
  industry:'Fashion', ratio:0.85, mediaType:'image', image:'linen',
  poster:'linen', width:1254, height:1254, position:'50% 30%',
  video:null, alt:'Natural linen jacket hanging in a sunlit window',
  featured:0, order:16, status:'Concept',
  objective:'Introduce the summer collection.',
  description:'Window light reveals the weave and weight of the fabric.',
  deliverables:'Collection key art and social crops',
  images:[{image:'linen-detail',alt:'Detail of the linen weave'}],
  related:['olive','fashion']
},
```

- Keep original artwork in design-assets/studio, outside the published directory. Use dist/studio/media/linen.webp and linen-480.webp for the full image and 480px thumbnail. Repeat for each additional image and custom poster. Specify actual full width and height, including for optional detail images. Use ratio for the desktop row width divided by height. The mobile gallery uses its own crops.
- Convert with ffmpeg -i linen.png -quality 90 linen.webp and ffmpeg -i linen.png -vf scale=480:-1 -quality 84 linen-480.webp. Keep lettering separate in the graphics map in studio.js and studio.css. The growth report is drawn as an SVG with illustrative data only.
- Maintain five featured entries numbered 1 to 5. Number 3 opens in the centre. To feature another project, transfer the number from an existing entry and set that entry to 0.
- For a film, create dist/studio/video/ and add the actual media. Set mediaType to 'video', video to ['linen.webm','linen.mp4'] or one supported file, poster to 'linen', and captions to 'linen-en.vtt' for dialogue. Place captions in the video folder. Retain an image pair for the poster. Test sound, captions and playback on a phone before publishing. No video files are needed for the current stills.
- Set related to existing IDs. Add original alternate views through images. A detail crop is used when no alternate exists. All copy is maintained in trusted source files.
- Start a project uses the existing Calendly event in dist/config.js. Request a similar project supplies the service and public reference in Calendly's first free-text answer (a1). Check that question after editing invitee questions. There is no new data store or form endpoint.
- Check the gallery after edits, including combined empty filters, Escape, browser Back, arrow keys, swipe, reduced motion and direct project URLs. Screenshot files are local review artifacts outside dist.

