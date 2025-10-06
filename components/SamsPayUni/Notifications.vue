<template>
    <section class="user-role">
        <main-layout>
    
            <div class="card">
                <div class="card-header d-block">
                    <div class="row">
                        <div class="col-6 col-md-6">
                            <h3>Notifications</h3>
                            <small class="cursor-pointer badge badge-pill badge-light-primary mr-1" v-html="('Total - ' + totalNotificationCount)"></small>
                        </div>
                    </div>
                </div>
                <div class="card-body p-0">
                    <div class="table-responsive user-role-table">
                        <table class="table table-hover">
                            <thead>
                                <tr>
                                    <th>SL</th>
                                    <th>Creator</th>
                                    <th>Message</th>
                                    <th class="text-center" width="205">Action</th>
                                </tr>
                            </thead>
                            <tbody v-if="listData && listData.length > 0">
                                <tr v-for="(row, index) in listData" :key="index">
                                    <td v-html="(pagination.slOffset + index)"></td>
                                    <td>
                                        <div class="avatar bg-light-primary">
                                            <div class="avatar-content" v-tooltip="`Creator: ${row.creator}`" v-html="avatarText(row.creator)"></div>
                                        </div>
                                    </td>
                                    <td>
                                        <div class="media-body">
                                            <p class="media-heading">
                                                <span class="font-weight-bolder text-uclan" v-if="row.url" v-on:click="goto_url(row)" v-html="row.subject+': '"></span>
                                                <span class="font-weight-bolder" v-else v-html="row.subject+': '"></span>
                                                <span v-html="row.msg"></span>
                                            </p>
                                            <small class="notification-text">
                                                <i class="fa fa-user-o mr-25" aria-hidden="true"></i>
                                                <span v-html="row.creator"></span>
                                                <i class="fa fa-clock-o mx-25" aria-hidden="true"></i>
                                                <span v-html="dNow(row.created_at)"></span>
                                            </small>
                                        </div>
                                    </td>
                                    <td class="text-center">
                                        <!-- <button @click="deleteData(row, index)" class="btn btn-outline-danger btn-sm"  style="margin-right: 5px;">
                                            <trash-2-icon size="1.5x" class="custom-class" style="color:red"></trash-2-icon>
                                        </button> -->
                                        <i aria-hidden="true" @click="deleteData(row, index)" class="fa fa-times-circle text-danger font-size-22 has-tooltip" v-tooltip="'Close'"></i>
                                    </td>
                                </tr>
                            </tbody>
                            <tbody v-else>
                                <tr>
                                    <th colspan="4" class="text-center">
                                        <span v-if="listData === null" >Processing...</span>
                                        <span v-else >
                                            <i class="fa fa-exclamation-triangle text-danger" aria-hidden="true"></i>
                                            Found no data.
                                        </span>
                                    </th>
                                </tr>
                            </tbody>
                        </table>

                        <b-pagination
                            class="mt-1 mr-1"
                            align="right"
                            v-model="pagination.currentPage"
                            pills
                            :per-page="pagination.perPage"
                            :total-rows="pagination.totalRows"
                            @input="searchData"
                            >
                        </b-pagination>
                    </div>
                </div>
            </div>
        </main-layout>
    </section>
    </template>
    
    <script>
    
    import MainLayout from './MainLayout.vue';
    import feather from 'feather-icons';
    import { EditIcon, Trash2Icon, XIcon } from 'vue-feather-icons'
    import { BPagination } from 'bootstrap-vue-next'
    // import swal from 'bootstrap-sweetalert';
    import Swal from 'sweetalert2'
    
    export default{
        name: 'Notifications',
        metaInfo: {
            titleTemplate:' %s | Notifications'
        },
        components:{
            MainLayout,
            EditIcon,
            Trash2Icon,
            XIcon,
            BPagination
        },
        data:()=>{
            return {
                listData: null,
                totalNotificationCount: null,
            };
        },
        computed: {
        },
        created: async function(){
            this.setup_urls();
            this.getListData()
        },
        methods:{
            searchData: function () {
                this.getListData()
            },
            getListData: async function () {
                var ref=this;
                var jq=ref.jq();
                try {
                    ref.wait_me('.user-role-table');
                    var res = await jq.get(ref.url('api/v1/uclan/ajax/get_all_bell_notifications'));

                    if (res.data.list.data.length) {
                        this.listData = res.data.list.data.map(item => {
                            const CustomizeData = {
                                id: item.id
                            }
                            return Object.assign(CustomizeData, item.data)
                        })
                    }

                    this.totalNotificationCount = res.data.totalNotificationCount
                    this.paginationData(res.data.list)
                } catch (err) {
                    ref.alert(ref.err_msg(err), 'error');
                }
                finally {
                    ref.wait_me('.user-role-table', 'hide');
                }
            },
            goto_url: function(row){
                if (row.url) {
                    // window.location.href = row.url;
                    window.open(row.url, '_blank')
                }
            },
            // deleteData: async function (item, index) {
    
            //     const swalWithBootstrapButtons = Swal.mixin({
            //         customClass: {
            //             confirmButton: 'btn btn-success',
            //             cancelButton: 'btn btn-danger ml-2'
            //         },
            //         buttonsStyling: false
            //     })
    
            //     swalWithBootstrapButtons.fire({
            //         title: 'Delete!',
            //         html: "Are you sure to mark as read?",
            //         icon: 'warning',
            //         showCancelButton: true,
            //         confirmButtonText: 'Yes',
            //         cancelButtonText: 'No',
            //         // reverseButtons: true
            //     }).then((result) => {
            //         if (result.isConfirmed) {
            //             this.deleteDataConfirm(item, index)
            //         }
            //     })
            // },
            deleteData: async function(item, index){
    
                var ref=this;
                var jq=ref.jq();
    
                var form_data={
                    notification_id: item.id
                }
    
                try{
    
                    var res = await jq.post(
                        ref.url('api/v1/uclan/ajax/set_notification_read_at'), form_data
                    );
    
                    this.listData.splice(index, 1);
                    ref.alert(res.msg);
                    this.getListData()
                }catch(err){
                    ref.alert(ref.err_msg(err), 'error');
                }
    
            },
        },
        mounted: function(){
            feather.replace();
        }
    }
    </script>
    