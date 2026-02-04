- khoi tao package.json 
npm init -y

- khoi tao API express
npm install express

npm install nodemon --save-dev

- thực hiện thay đổi mới từ file schema.prisma vô database
npx prisma migrate dev --name tenten

- Kéo thay đổi từ database tới file schema.prisma
npx prisma db pull

- generate ra 1 client để tương tác với database
npx prisma generate (generate khi thay đôi schema hoặc khởi tạo)