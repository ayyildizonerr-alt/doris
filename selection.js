export const limits={
 photo:{mb:24,formats:'JPG, PNG, WEBP, HEIC, AVIF',mime:/^image\/(?:p?jpe?g|png|x-png|webp|avif|hei[cf])$/,ext:/\.(?:jpe?g|png|webp|avif|hei[cf])$/i},
 video:{mb:350,formats:'MP4, WEBM, MOV, M4V',mime:/^video\/(?:mp4|quicktime|webm|x-m4v|mov)$/,ext:/\.(?:mp4|webm|mov|m4v)$/i}
};
// Providers sometimes leave the MIME type blank. Actual decoding must also succeed.
export function validate(kind,file){
 const spec=limits[kind];
 if(!spec||!file||!file.size)return 'emptyFile';
 if(file.size>spec.mb*1e6)return 'tooBig';
 const mime=(file.type||'').toLowerCase().split(';')[0];
 const generic=['','application/octet-stream','binary/octet-stream'].includes(mime);
 if(!spec.mime.test(mime)&&!(generic&&spec.ext.test(file.name)))return kind+'Type';
 return '';
}
