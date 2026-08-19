<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use App\Models\Table;
use Illuminate\Http\Request;

class OrderController extends Controller
{
    /**
     * Obter ou criar uma order aberta para a mesa.
     */
    public function getOrCreate(Table $table)
    {
        $order = $table->activeOrder;

        if (!$order) {
            // Cria a order mas NÃO marca a mesa como ocupada ainda.
            // A mesa só fica ocupada quando o primeiro item for adicionado.
            $order = Order::create([
                'table_id' => $table->id,
                'status' => 'open',
            ]);
        }

        $order->load('items.product');

        return response()->json($order);
    }

    /**
     * Adicionar item à order.
     */
    public function addItem(Request $request, Order $order)
    {
        $request->validate([
            'product_id' => 'required|exists:products,id',
            'quantity' => 'sometimes|integer|min:1',
        ]);

        $product = Product::findOrFail($request->product_id);
        $quantity = $request->quantity ?? 1;

        // Marca a mesa como ocupada assim que o primeiro item é adicionado
        if ($order->table->status !== 'occupied') {
            $order->table->update(['status' => 'occupied']);
        }

        $existingItem = $order->items()->where('product_id', $product->id)->first();

        if ($existingItem) {
            $existingItem->update([
                'quantity' => $existingItem->quantity + $quantity,
            ]);
        } else {
            OrderItem::create([
                'order_id' => $order->id,
                'product_id' => $product->id,
                'quantity' => $quantity,
                'unit_price' => $product->price,
            ]);
        }

        $order->load('items.product');

        return response()->json($order);
    }

    /**
     * Remover item da order.
     */
    public function removeItem(Order $order, OrderItem $item)
    {
        if ($item->order_id !== $order->id) {
            return response()->json(['message' => 'Item não pertence a esta order.'], 403);
        }

        $item->delete();

        $order->load('items.product');

        if ($order->items->isEmpty()) {
            $table = $order->table;
            $order->delete();
            $table->update(['status' => 'free']);

            return response()->json(['message' => 'Order removida (vazia).', 'order' => null]);
        }

        return response()->json($order);
    }

    /**
     * Atualizar quantidade de um item.
     */
    public function updateItem(Request $request, Order $order, OrderItem $item)
    {
        if ($item->order_id !== $order->id) {
            return response()->json(['message' => 'Item não pertence a esta order.'], 403);
        }

        $request->validate([
            'quantity' => 'required|integer|min:1',
        ]);

        $item->update(['quantity' => $request->quantity]);

        $order->load('items.product');

        return response()->json($order);
    }

    /**
     * Fechar a conta (pagar).
     */
    public function close(Order $order)
    {
        $table = $order->table;

        $order->update(['status' => 'closed']);

        if ($table->is_temporary) {
            $table->delete();
        } else {
            $table->update(['status' => 'free']);
        }

        return response()->json([
            'message' => 'Conta fechada com sucesso.',
            'table_deleted' => $table->is_temporary,
        ]);
    }
}
