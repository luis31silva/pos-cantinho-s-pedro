<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Table;
use App\Models\Product;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        User::create([
            'name' => 'Admin',
            'pin' => '1234',
        ]);

        $mesas = ['Mesa 1', 'Mesa 2', 'Mesa 3', 'Mesa 4', 'Mesa 5', 'Mesa 6'];
        foreach ($mesas as $mesa) {
            Table::create(['name' => $mesa]);
        }

        $produtos = [
            ['name' => 'Água 0.5L', 'price' => 1.00, 'category' => 'Bebidas'],
            ['name' => 'Água 1.5L', 'price' => 1.50, 'category' => 'Bebidas'],
            ['name' => 'Coca-Cola', 'price' => 1.80, 'category' => 'Bebidas'],
            ['name' => 'Sumol', 'price' => 1.80, 'category' => 'Bebidas'],
            ['name' => 'Cerveja Imperial', 'price' => 1.50, 'category' => 'Bebidas'],
            ['name' => 'Vinho Tinto (copo)', 'price' => 2.00, 'category' => 'Bebidas'],
            ['name' => 'Vinho Branco (copo)', 'price' => 2.00, 'category' => 'Bebidas'],
            ['name' => 'Café', 'price' => 0.80, 'category' => 'Bebidas'],
            ['name' => 'Pão e Manteiga', 'price' => 1.50, 'category' => 'Entradas'],
            ['name' => 'Azeitonas', 'price' => 2.50, 'category' => 'Entradas'],
            ['name' => 'Queijo e Presunto', 'price' => 5.00, 'category' => 'Entradas'],
            ['name' => 'Bacalhau à Brás', 'price' => 12.00, 'category' => 'Pratos'],
            ['name' => 'Bife à Café', 'price' => 11.00, 'category' => 'Pratos'],
            ['name' => 'Frango Grelhado', 'price' => 9.00, 'category' => 'Pratos'],
            ['name' => 'Prego no Prato', 'price' => 8.50, 'category' => 'Pratos'],
            ['name' => 'Sardinha Assada', 'price' => 10.00, 'category' => 'Pratos'],
            ['name' => 'Pudim', 'price' => 3.00, 'category' => 'Sobremesas'],
            ['name' => 'Mousse Chocolate', 'price' => 3.50, 'category' => 'Sobremesas'],
            ['name' => 'Fruta da Época', 'price' => 2.50, 'category' => 'Sobremesas'],
        ];

        foreach ($produtos as $produto) {
            Product::create($produto);
        }
    }
}
