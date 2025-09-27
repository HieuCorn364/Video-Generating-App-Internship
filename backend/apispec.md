http://127.0.0.1:5000

### POST /api/auth/signup
Registers a new user.
#### 🟢 Request Headers
- Content-Type: application/json
#### 🟢 Request Body
    {
        "username": "john_doe",
        "email": "john@example.com",
        "password": "securePassword123"
    }
#### 🔵 Success Response (201)
    {
        "message": "User registered"
    }
#### 🔴 Error Responses
| HTTP Code | Reason                  | Sample Response                          |
|-----------|-------------------------|------------------------------------------|
| 400       | Email already exists    |    { "message": "Email already exists" } |
| 400       | Username already exists | { "message": "Username already exists" } |



### POST /api/auth/login
Authenticates a user and returns JWT tokens.
#### 🟢 Request Headers
- Content-Type: application/json
#### 🟢 Request Body
    {
        "username": "john_doe",
        "password": "securePassword123"
    }
#### 🔵 Success Response (200)
    {
        "access_token": "<JWT_ACCESS_TOKEN>",
        "refresh_token": "<JWT_REFRESH_TOKEN>"
    }
#### 🔴 Error Response
| HTTP Code | Reason              | Sample Response                          |
|-----------|---------------------|------------------------------------------|
| 401       | Invalid credentials |     { "message": "Invalid credentials" } |
### GET /me (Get My Profile)
Returns the profile information of the currently authenticated user.  
Requires a valid access token.
#### 🟢 Request Headers
- Authorization: Bearer `<ACCESS_TOKEN>`
#### 🟢 Request Query Params
_None._
#### 🔵 Success Response (200)
    {
        "id": 1,
        "username": "johndoe",
        "email": "johndoe@example.com"
    }
> Provides basic identity details of the logged-in user.
#### 🔴 Error Responses
| HTTP Code | Reason         |  Sample Response                        |
|-----------|----------------|-----------------------------------------|
| 500       | Server error   | { "error": "Unexpected error message" } |



### POST /api/auth/refresh
Generates a new access token using a valid refresh token.
#### 🟢 Request Headers
- Content-Type: application/json  
- Authorization: Bearer `<REFRESH_TOKEN>`
> 📝 This endpoint **requires a valid refresh token** in the `Authorization` header.
#### 🟢 Request Body
    {}
(No body is required — only the refresh token in the header.)
#### 🔵 Success Response (200)
    {
        "access_token": "<NEW_JWT_ACCESS_TOKEN>"
    }
#### 🔴 Error Responses
| HTTP Code | Reason                    | Sample Response                             |
|-----------|---------------------------|---------------------------------------------|
| 401       | Missing/invalid token     | { "msg": "Missing Authorization Header" }   |
| 422       | Expired/malformed token   | { "msg": "Token has expired" }              |



### POST /api/topic/suggestions
Returns a list of suggested topics based on a keyword.  
Requires a valid access token.
#### 🟢 Request Headers
- Content-Type: application/json  
- Authorization: Bearer `<ACCESS_TOKEN>`
#### 🟢 Request Body
    {
        "keyword": "machine learning"
    }
> `keyword` (string): The base term to generate topic suggestions for.
#### 🔵 Success Response (200)
    {
        "suggested_topics": [
            "Machine Learning in Healthcare",
            "Supervised Learning",
            "Unsupervised Learning"
        ]
    }
#### 🔴 Error Response (500)
| HTTP Code | Reason            | Sample Response                              |
|-----------|-------------------|----------------------------------------------|
| 500       | Server error      | { "suggested_topics": [ "Lỗi: <error_message>" ] } |



### POST /api/script/generate
Generates a video script based on topic, tone, and length.  
Requires a valid access token.
#### 🟢 Request Headers
- Content-Type: application/json  
- Authorization: Bearer `<ACCESS_TOKEN>`
#### 🟢 Request Body
    {
        "topic": "how to save money",
        //"tone": "friendly",
        //"length": 150
    }
> - `topic` (string): Main subject of the video  
//> - `tone` (string, option): Writing style (e.g., friendly, formal)  
//> - `length` (integer): Desired script length (word count or similar unit)
#### 🔵 Success Response (200)
    {
        "script": "Saving money can be easier than you think. Start by tracking your spending..."
    }
#### 🔴 Error Response (500)
| HTTP Code | Reason       | Sample Response                        |
|-----------|--------------|----------------------------------------|
| 500       | Server error | { "script": "Lỗi: <error_message>" }   |



### POST /api/audio/generate (Audio)
Converts a text script into audio using TTS (Text-to-Speech).  
Requires a valid access token.
#### 🟢 Request Headers
- Content-Type: application/json  
- Authorization: Bearer `<ACCESS_TOKEN>`
#### 🟢 Request Body
    {
        "script": "Welcome to our channel! Today we’ll show you how to save money easily."
    }
> `script` (string): The text content to convert into audio.
#### 🔵 Success Response (200)
    {
        "audio_url": "https://your-cdn.com/audio/abc123.mp3"
    }
#### 🔴 Error Responses
| HTTP Code | Reason            | Sample Response                           |
|-----------|-------------------|-------------------------------------------|
| 400       | Missing script    | { "error": "Missing script" }             |
| 500       | Server error      | { "error": "Unexpected error message" }   |



### POST /api/image/upload (Image)
Uploads an image file and returns the server-side storage path.
#### 🟢 Request Headers
- Content-Type: multipart/form-data
#### 🟢 Request Body (Form Data)
- `image` (file): The image file to upload.
#### 🟢 Example cURL

#### 🔵 Success Response (200)
    {
        "image_path": "temp/images/9f1c3a2be3e24f9b86e36b74b9a5cf48.jpg"
    }
#### 🔴 Error Response
| HTTP Code | Reason           | Sample Response                         |
|-----------|------------------|-----------------------------------------|
| 400       | No image uploaded | { "error": "No image uploaded" }       |



### POST /api/video/generate (Video)
Creates a video using the provided script, audio, and image.  
Requires a valid access token.
#### 🟢 Request Headers
- Content-Type: application/json  
- Authorization: Bearer `<ACCESS_TOKEN>`
#### 🟢 Request Body
    {
        "script": "Welcome to our channel...",
        "audio_path": "temp/audio/abc123.mp3",
        "image_path": "temp/images/xyz789.jpg"
    }
> - `script` (string): The original video script  
> - `audio_path` (string): Path to the generated audio file  
> - `image_path` (string): Path to the uploaded image
#### 🔵 Success Response (200)
    {
        "video_url": "temp/videos/456def.mp4"
    }
#### 🔴 Error Responses
| HTTP Code | Reason                           | Sample Response                                             |
|-----------|----------------------------------|--------------------------------------------------------------|
| 400       | Missing required fields          | { "error": "Missing script, audio_path, or image_path" }    |
| 500       | Server error during video render | { "error": "Unexpected error message" }                     |



### POST /api/video/confirm-upload (Video Final Upload)
Uploads a finalized video file to Cloudinary and stores video metadata in the database.  
Requires a valid access token.
#### 🟢 Request Headers
- Content-Type: application/json  
- Authorization: Bearer `<ACCESS_TOKEN>`
#### 🟢 Request Body
    {
        "video_path": "temp/videos/456def.mp4",
        "title": "How to Save Money Fast",
        "description": "This video shows quick tips for saving money effectively."
    }
> - `video_path` (string): Path to the locally generated video file  
> - `title` (string, optional): Title of the video  
> - `description` (string, optional): Description of the video
#### 🔵 Success Response (200)
    {
        "message": "Upload successful",
        "video_url": "https://res.cloudinary.com/yourcloud/video/upload/xyz123.mp4"
    }
#### 🔴 Error Responses
| HTTP Code | Reason                  | Sample Response                          |
|-----------|-------------------------|-------------------------------------------|
| 404       | Video not found         | { "error": "Video file not found" }       |
| 500       | Upload or DB failure    | { "error": "Unexpected error message" }   |



### GET /api/video/ (Get My Videos)
Fetches all videos uploaded by the authenticated user, sorted by newest first.  
Requires a valid access token.
#### 🟢 Request Headers
- Authorization: Bearer `<ACCESS_TOKEN>`
#### 🟢 Request Query Params
_None._
#### 🔵 Success Response (200)
    [
        {
            "id": 12,
            "title": "How to Save Money Fast",
            "description": "Quick tips for saving money.",
            "cloudinary_url": "https://res.cloudinary.com/yourcloud/video/upload/xyz123.mp4",
            "duration_seconds": 58,
            "created_at": "2025-07-08 10:45:23"
        },
        ...
    ]
> Returns an array of video objects, ordered by `created_at` descending.
#### 🔴 Error Responses
| HTTP Code | Reason                  | Sample Response                          |
|-----------|-------------------------|-------------------------------------------|
| 500       | Server error            | { "error": "Unexpected error message" }   |
