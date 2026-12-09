if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init)
} else {
    init()
}

function init() {
    const data = {
        name: 'Каталог товаров',
        hasChildren: true,
        items: [
            {
                name: 'Мойки',
                hasChildren: true,
                items: [
                    {
                        name: 'Ulgran1',
                        hasChildren: true,
                        items: [
                            { name: 'SMT1', hasChildren: false, items: [] },
                            { name: 'SMT2', hasChildren: false, items: [] }
                        ]
                    },
                    {
                        name: 'Virgo Mramor',
                        hasChildren: false
                    },
                    {
                        name: 'Ulgran2',
                        hasChildren: true,
                        items: [
                            { name: 'SMT3', hasChildren: false, items: [] },
                            { name: 'SMT4', hasChildren: false, items: [] }
                        ]
                    },
                    {
                        name: 'Virgo Glass',
                        hasChildren: false
                    }
                ]
            },
            {
                name: 'Фильтры',
                hasChildren: true,
                items: [
                    {
                        name: 'Ulgran3',
                        hasChildren: true,
                        items: [
                            { name: 'SMT5', hasChildren: false, items: [] },
                            { name: 'SMT6', hasChildren: false, items: [] }
                        ]
                    },
                    {
                        name: 'Virgo Mramor',
                        hasChildren: false
                    }
                ]
            }
        ]
    }

    const listContainer = document.getElementById('list-items')
    const items = new ListItems(listContainer, data)
    
    items.render()
    items.init()
}

function ListItems(el, data) {
    this.el = el;
    this.data = data;

    this.init = function () {
        this.el.addEventListener('click', (event) => {
            if (event.target.closest('[data-open]')) {
                const parentItem = event.target.closest('[data-parent]');
                if (parentItem) {
                    this.toggleItems(parentItem);
                }
            }
        });
    }

    this.render = function () {
        const html = this.renderItems(this.data);
        this.el.innerHTML = html;
    }

    this.renderItems = function (item) {
        if (!item.hasChildren || item.items.length === 0) {
            return `
                <div class="list-item">
                    <div class="list-item__inner">
                        <img class="list-item__folder" src="img/folder.png" alt="folder">
                        <span>${item.name}</span>
                    </div>
                </div>
            `;
        }

        const childrenHtml = item.items.map(child => this.renderItems(child)).join('');

        return `
            <div class="list-item list-item_open" data-parent>
                <div class="list-item__inner">
                    <img class="list-item__arrow" src="img/chevron-down.png" alt="chevron-down" data-open>
                    <img class="list-item__folder" src="img/folder.png" alt="folder">
                    <span>${item.name}</span>
                </div>
                <div class="list-item__items">
                    ${childrenHtml}
                </div>
            </div>
        `;
    }

    this.toggleItems = function (parent) {
        parent.classList.toggle('list-item_open');
    }
}