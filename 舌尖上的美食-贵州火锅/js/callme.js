var com = {
    template: '#tmp1',
    data() {
        return {
            user: '',
            content: ''
        }
    },
    methods: {
        postComment() {
            var comments = { id: Date.now(), user: this.user, content: this.content }
            var list = JSON.parse(localStorage.getItem('cmt') || '[]')

            list.unshift(comments)

            localStorage.setItem('cmt', JSON.stringify(list))
            this.user = this.content = ''
            this.$emit('func')
        }
    }
}

var vm = new Vue({
    el: '#app',
    data: {
        list: [
            { id: Date.now(), user: '小小', content: '天生我材必有用' },
            { id: Date.now(), user: '小小1', content: '天生我材' },
        ]
    },

    created() {
        this.show()
    },
    methods: {
        show() {
            var list = JSON.parse(localStorage.getItem('cmt') || '[]')
            this.list = list
        }
    },
    components: {
        'ctm': com
    }
})