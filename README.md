# Video-Generating-App


backend:
- pip install -r requirements.txt
- tạo postgres database từ file create_video_app_schema.sql sử dụng
    psql -U username -d database_name -f path_to_sql_file
- chỉnh sửa file .env
- chạy lệnh flask run

frontend:
- npm install
- npm run dev

