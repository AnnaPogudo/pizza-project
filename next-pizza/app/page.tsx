import {
  TopBar,
  Container,
  Title,
  Filters,
  ProductsGroupList,
} from "@/components/shared";
import { ProductCard } from "@/components/shared/product-card";

export default function Home() {
  return (
    <>
      <Container className="mt-8">
        <Title text="Все пиццы" size="lg" className="font-bold" />
      </Container>
      <TopBar />

      <Container className="mt-10 pb-14">
        <div className="flex gap-[80px]">
          <div className="w-[250px]">
            <Filters />
          </div>
          <div className="flex-1">
            <div className="flex flex-col gap-16"></div>
            <ProductsGroupList
              title="Пиццы"
              items={[
                {
                  id: 13,
                  name: "Чизбургер-пицца",
                  imageUrl:
                    "https://media.dodostatic.net/image/r:584x584/01985549922674b693ad90765f42c353.avif",
                  price: 399,
                  items: [{ price: 399 }],
                },
                {
                  id: 14,
                  name: "Чизбургер-пицца",
                  imageUrl:
                    "https://media.dodostatic.net/image/r:584x584/01985549922674b693ad90765f42c353.avif",
                  price: 399,
                  items: [{ price: 399 }],
                },
                {
                  id: 15,
                  name: "Чизбургер-пицца",
                  imageUrl:
                    "https://media.dodostatic.net/image/r:584x584/01985549922674b693ad90765f42c353.avif",
                  price: 399,
                  items: [{ price: 399 }],
                },
                {
                  id: 16,
                  name: "Чизбургер-пицца",
                  imageUrl:
                    "https://media.dodostatic.net/image/r:584x584/01985549922674b693ad90765f42c353.avif",
                  price: 399,
                  items: [{ price: 399 }],
                },
                {
                  id: 17,
                  name: "Чизбургер-пицца",
                  imageUrl:
                    "https://media.dodostatic.net/image/r:584x584/01985549922674b693ad90765f42c353.avif",
                  price: 399,
                  items: [{ price: 399 }],
                },
                {
                  id: 18,
                  name: "Чизбургер-пицца",
                  imageUrl:
                    "https://media.dodostatic.net/image/r:584x584/01985549922674b693ad90765f42c353.avif",
                  price: 399,
                  items: [{ price: 399 }],
                },
                {
                  id: 19,
                  name: "Чизбургер-пицца",
                  imageUrl:
                    "https://media.dodostatic.net/image/r:584x584/01985549922674b693ad90765f42c353.avif",
                  price: 399,
                  items: [{ price: 399 }],
                },
                {
                  id: 20,
                  name: "Чизбургер-пицца",
                  imageUrl:
                    "https://media.dodostatic.net/image/r:584x584/01985549922674b693ad90765f42c353.avif",
                  price: 399,
                  items: [{ price: 399 }],
                },
                {
                  id: 21,
                  name: "Чизбургер-пицца",
                  imageUrl:
                    "https://media.dodostatic.net/image/r:584x584/01985549922674b693ad90765f42c353.avif",
                  price: 399,
                  items: [{ price: 399 }],
                },
                {
                  id: 22,
                  name: "Чизбургер-пицца",
                  imageUrl:
                    "https://media.dodostatic.net/image/r:584x584/01985549922674b693ad90765f42c353.avif",
                  price: 399,
                  items: [{ price: 399 }],
                },
                {
                  id: 23,
                  name: "Чизбургер-пицца",
                  imageUrl:
                    "https://media.dodostatic.net/image/r:584x584/01985549922674b693ad90765f42c353.avif",
                  price: 399,
                  items: [{ price: 399 }],
                },
                {
                  id: 24,
                  name: "Чизбургер-пицца",
                  imageUrl:
                    "https://media.dodostatic.net/image/r:584x584/01985549922674b693ad90765f42c353.avif",
                  price: 399,
                  items: [{ price: 399 }],
                },
              ]}
              categoryId={1}
            />

            <ProductsGroupList
              title="Завтрак"
              items={[
                {
                  id: 1,
                  name: "Чизбургер-пицца",
                  imageUrl:
                    "https://media.dodostatic.net/image/r:584x584/01985549922674b693ad90765f42c353.avif",
                  price: 399,
                  items: [{ price: 399 }],
                },
                {
                  id: 2,
                  name: "Чизбургер-пицца",
                  imageUrl:
                    "https://media.dodostatic.net/image/r:584x584/01985549922674b693ad90765f42c353.avif",
                  price: 399,
                  items: [{ price: 399 }],
                },
                {
                  id: 3,
                  name: "Чизбургер-пицца",
                  imageUrl:
                    "https://media.dodostatic.net/image/r:584x584/01985549922674b693ad90765f42c353.avif",
                  price: 399,
                  items: [{ price: 399 }],
                },
                {
                  id: 4,
                  name: "Чизбургер-пицца",
                  imageUrl:
                    "https://media.dodostatic.net/image/r:584x584/01985549922674b693ad90765f42c353.avif",
                  price: 399,
                  items: [{ price: 399 }],
                },
                {
                  id: 5,
                  name: "Чизбургер-пицца",
                  imageUrl:
                    "https://media.dodostatic.net/image/r:584x584/01985549922674b693ad90765f42c353.avif",
                  price: 399,
                  items: [{ price: 399 }],
                },
                {
                  id: 6,
                  name: "Чизбургер-пицца",
                  imageUrl:
                    "https://media.dodostatic.net/image/r:584x584/01985549922674b693ad90765f42c353.avif",
                  price: 399,
                  items: [{ price: 399 }],
                },
                {
                  id: 7,
                  name: "Чизбургер-пицца",
                  imageUrl:
                    "https://media.dodostatic.net/image/r:584x584/01985549922674b693ad90765f42c353.avif",
                  price: 399,
                  items: [{ price: 399 }],
                },
                {
                  id: 8,
                  name: "Чизбургер-пицца",
                  imageUrl:
                    "https://media.dodostatic.net/image/r:584x584/01985549922674b693ad90765f42c353.avif",
                  price: 399,
                  items: [{ price: 399 }],
                },
                {
                  id: 9,
                  name: "Чизбургер-пицца",
                  imageUrl:
                    "https://media.dodostatic.net/image/r:584x584/01985549922674b693ad90765f42c353.avif",
                  price: 399,
                  items: [{ price: 399 }],
                },
                {
                  id: 10,
                  name: "Чизбургер-пицца",
                  imageUrl:
                    "https://media.dodostatic.net/image/r:584x584/01985549922674b693ad90765f42c353.avif",
                  price: 399,
                  items: [{ price: 399 }],
                },
                {
                  id: 11,
                  name: "Чизбургер-пицца",
                  imageUrl:
                    "https://media.dodostatic.net/image/r:584x584/01985549922674b693ad90765f42c353.avif",
                  price: 399,
                  items: [{ price: 399 }],
                },
                {
                  id: 12,
                  name: "Чизбургер-пицца",
                  imageUrl:
                    "https://media.dodostatic.net/image/r:584x584/01985549922674b693ad90765f42c353.avif",
                  price: 399,
                  items: [{ price: 399 }],
                },
              ]}
              categoryId={2}
            />
          </div>
        </div>
      </Container>
    </>
  );
}
