import getColors from 'get-image-colors';
import path from 'path';

const imagePath = path.join(process.cwd(), 'public/profile.jpg');

getColors(imagePath).then(colors => {
    // colors is an array of color objects
    console.log(colors.map(color => color.hex()));
}).catch(err => {
    console.error(err);
});
