import { pipeline} from 'stream/promises';
import zlib from 'zlib';
import fs from 'fs'

await pipeline(
    fs.createReadStream('./readme4.txt'),
    zlib.createGzip(),
    fs.createWriteStream('./reademe4.txt.gz'),
);