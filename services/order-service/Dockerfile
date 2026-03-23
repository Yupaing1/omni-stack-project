# Stage 1: Build the binary
FROM golang:1.25.0 AS builder

WORKDIR /app

# mod ဖိုင်တွေကို အရင်ကူးမယ်
COPY go.mod go.sum* ./
RUN go mod tidy

# ကျန်တဲ့ code တွေအကုန်ကူးမယ်
COPY . .

# Go binary ကို 'main' ဆိုတဲ့ နာမည်နဲ့ build မယ်
RUN CGO_ENABLED=0 GOOS=linux go build -o /main .

# Stage 2: Run the binary
FROM alpine:latest

WORKDIR /

# Builder stage ကနေ build ထားတဲ့ main ဖိုင်ကိုပဲ ယူမယ်
COPY --from=builder /main /main

EXPOSE 8081

# /main ကို တိုက်ရိုက် run မယ်
CMD ["/main"]