# Assignment 2.4: File Handling & Media Pipelines

## Short Questions and Answers

### 1. Why do we check the image bytes with Sharp when Multer already checked the Content-Type? Give an attack that the second check stops.

Multer checks the Content-Type provided by the client, but this
information can be false. A user can rename a text file to `fake.png`
and send it as an image. Sharp checks the actual file bytes and image
structure. It rejects fake or invalid image files, which helps protect
our application.

### 2. Compare uploading through the API with presigned URLs: when would you choose each?

When uploading through the API, the file first goes to our server using
Multer, and the server processes it before storing it. This method is
simple and works well for small files, such as profile pictures. With a
presigned URL, the server creates a temporary secure URL and the browser
uploads the file directly to S3. I would choose API uploads for small
files and presigned URLs for large files because they reduce the work
and bandwidth used by our server.

### 3. Name three things our pipeline does to the image and explain why each matters.

First, the pipeline resizes the image into different sizes, such as
thumbnail, small, and medium, so the application can load an appropriate
size and save bandwidth. Second, it converts the images to WebP, which
usually reduces file size and helps pages load faster. Third, it removes
metadata such as EXIF location information, which protects the user's
privacy.

### 4. Why does every upload get a new random version in its filename?

Every upload gets a new random version so that each set of image files
has unique filenames. This prevents a browser or CDN from showing an old
cached image after the user uploads a new one. It also avoids filename
conflicts and makes it easier to identify and manage the files belonging
to each upload.
