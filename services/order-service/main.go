package main

import (
	"fmt"
	"log"
	"net/http"
	"time"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
	"gorm.io/driver/mysql"
	"gorm.io/gorm"
)

type Order struct {
	ID          uint    `gorm:"primaryKey" json:"id"`
	ProductName string  `json:"product_name"`
	Price       float64 `json:"price"`
	Status      string  `json:"status" gorm:"default:pending"`
}

var db *gorm.DB

func initDB() {
	// Docker Network ထဲမှာဆိုရင် Host က 'db' ဖြစ်ရပါမယ်
	dsn := "user:password@tcp(db:3306)/omni_db?charset=utf8mb4&parseTime=True&loc=Local"
	var err error

	// DB တက်လာတဲ့အထိ ၁၀ ကြိမ်လောက် (စက္ကန့် ၅၀) ကြိုးစားမယ်
	for i := 0; i < 10; i++ {
		db, err = gorm.Open(mysql.Open(dsn), &gorm.Config{})
		if err == nil {
			fmt.Println("✅ Database connected successfully!")
			break
		}
		log.Printf("⚠️ DB မတက်သေးပါ (Attempt %d/10)... 5s စောင့်ပါမယ်", i+1)
		time.Sleep(5 * time.Second)
	}

	if err != nil {
		log.Fatal("❌ DB ချိတ်လို့မရပါ (Connection Failed):", err)
	}

	db.AutoMigrate(&Order{})
}

func main() {
	initDB()

	r := gin.Default()
	r.Use(cors.Default())

	r.GET("/orders", func(c *gin.Context) {
		var orders []Order
		db.Find(&orders)
		c.JSON(http.StatusOK, orders)
	})

	r.POST("/orders", func(c *gin.Context) {
		var newOrder Order
		if err := c.ShouldBindJSON(&newOrder); err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
			return
		}
		db.Create(&newOrder)
		c.JSON(http.StatusOK, gin.H{"message": "Order saved!", "data": newOrder})
	})

	log.Println("🚀 Order Service starting on :8081")
	r.Run(":8081")
}