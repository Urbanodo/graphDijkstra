// --- Implémentation d'un MinHeap ---
class MinHeap {
    constructor() {
        this.heap = [];
    }

    insert(node, priority) {
        this.heap.push({ node, priority });
        this.bubbleUp(this.heap.length - 1);
    }

    bubbleUp(index) {
        while (index > 0) {
            let parentIndex = Math.floor((index - 1) / 2);
            if (this.heap[parentIndex].priority <= this.heap[index].priority) break;
            [this.heap[parentIndex], this.heap[index]] = [this.heap[index], this.heap[parentIndex]];
            index = parentIndex;
        }
    }

    extractMin() {
        if (this.heap.length === 0) return null;
        const min = this.heap[0];
        const end = this.heap.pop();
        if (this.heap.length > 0) {
            this.heap[0] = end;
            this.sinkDown(0);
        }
        return min;
    }

    sinkDown(index) {
        const length = this.heap.length;
        const element = this.heap[index];

        while (true) {
            let left = 2 * index + 1;
            let right = 2 * index + 2;
            let swap = null;

            if (left < length && this.heap[left].priority < element.priority) swap = left;
            if (right < length && this.heap[right].priority < (swap === null ? element.priority : this.heap[left].priority)) swap = right;

            if (swap === null) break;
            [this.heap[index], this.heap[swap]] = [this.heap[swap], this.heap[index]];
            index = swap;
        }
    }

    isEmpty() {
        return this.heap.length === 0;
    }
}

// --- Algorithme de Dijkstra optimisé avec MinHeap et suivi des chemins ---
function dijkstra(graph, start) {
    const distances = {};   // distances finales
    const previous = {};    // pour reconstruire le chemin
    const heap = new MinHeap();

    // Initialiser toutes les distances à l'infini et previous à null
    for (let node in graph) {
        distances[node] = Infinity;
        previous[node] = null;
    }
    distances[start] = 0;

    // Ajouter le sommet de départ dans le heap
    heap.insert(start, 0);

    while (!heap.isEmpty()) {
        const { node: currentNode, priority: currentDist } = heap.extractMin();

        // Vérifier tous les voisins du noeud actuel
        for (let neighbor in graph[currentNode]) {
            let newDist = currentDist + graph[currentNode][neighbor];
            if (newDist < distances[neighbor]) {
                distances[neighbor] = newDist;
                previous[neighbor] = currentNode; // sauvegarder le chemin
                heap.insert(neighbor, newDist);
            }
        }
    }

    // Fonction pour reconstruire le chemin depuis start vers un noeud donné
    function getPath(to) {
        const path = [];
        let current = to;
        while (current) {
            path.unshift(current);
            current = previous[current];
        }
        return path[0] === start ? path : [];
    }

    return { distances, getPath };
}

// --- Exemple d'utilisation ---
const graph = {
    'A': { 'B': 4, 'C': 2 },
    'B': { 'A': 4, 'C': 5, 'D': 10 },
    'C': { 'A': 2, 'B': 5, 'D': 3 },
    'D': { 'B': 10, 'C': 3 }
};

const result = dijkstra(graph, 'A');

console.log("Distances :", result.distances);
console.log("Chemin le plus court de A à D :", result.getPath('D'));
console.log("Chemin le plus court de A à B :", result.getPath('B'));
