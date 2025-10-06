<template>
    <main-layout>
        <div class="content-header row">
            <div class="content-header-left col-md-9 col-12 mb-2">
                <div class="row breadcrumbs-top">
                    <div class="col-12">
                        <!-- <h2 class="content-header-title float-left mb-0">Settings</h2> -->
                        <h5 class="content-header-title float-left mt-50">Settings</h5>
                        <div class="breadcrumb-wrapper">
                            <ol class="breadcrumb">
                                <li class="breadcrumb-item"><router-link to="/">Dashboard</router-link></li>
                                <li class="breadcrumb-item">Settings</li>
                                <li class="breadcrumb-item"><router-link to="/settings/manage-base-fee">Manage Base Fee</router-link></li>
                                <li class="breadcrumb-item"><router-link to="/settings/manage-base-fee">{{ info.academic_year.session }}</router-link></li>
                                <li class="breadcrumb-item active">Academic Year Wise Departments</li>
                            </ol>
                        </div>
                    </div>
                </div>
            </div>
        </div>


        <div class="content-body">
            <section class="courses_and_tuition_fess">


                    <div class="card">
                        <div class="card-header d-block">
                            <div class="row">
                                <div class="col-6 col-md-6">
                                    <h3>Departments For <strong v-html="info.academic_year.session"></strong> Academic Year</h3>
                                </div>
                                <div class="col-6 text-right">
                                    <button v-on:click="goto('/settings/manage-base-fee')" type="button" class="btn btn-light waves-effect waves-float waves-light mr-50">
                                        <i data-feather="arrow-left"></i>
                                        Go Back
                                    </button>
                                    <button type="button" class="btn btn-primary waves-effect waves-float waves-light" v-on:click="toggle_right_sidebar_form()">
                                        <i data-feather="plus-square"></i>
                                        Add New
                                    </button>
                                    <!-- <router-link :to="`/settings/import-academic-year-wise-multiple-school-and-courses/${hash_id(info.academic_year.id)}`" type="button" class="btn btn-info waves-effect waves-float waves-light ml-1">
                                        <i data-feather="plus-square"></i>
                                        Import Multiple Courses
                                    </router-link>
                                    <button type="button" @click="toggle_filter()" class="btn btn-secondary waves-effect waves-float waves-light ml-1"><i data-feather='filter'></i></button> -->
                                </div>
                            </div>
                        </div>
                        <div class="card-body p-0">
                            <div class="row">
                                <div class="col">
                                    <small @click="getListData()" class="cursor-pointer badge badge-pill badge-light-primary ml-1 mb-50" v-html="'Total - ' + totalRowCount"></small>
                                </div>
                                <div class="col text-right">
                                    <!-- <a :href="list_data_download_url" download v-tooltip="'Download Academic Year Wise Tuition Fees'" class="mr-1">
                                        <i class="fa fa-cloud-download text-uclan font-size-20" aria-hidden="true"></i>
                                    </a> -->
                                </div>
                            </div>
                            <div class="table-responsive user-role-table">
                                <table class="table table-hover">
                                    <thead>
                                        <tr>
                                            <th width="2%">SL</th>
                                            <th width="13%">Name</th>
                                            <th width="13%">Faculty</th>
                                            <th class="text-right"  width="18%">Base Fees</th>
                                            <th class="text-center" width="15%">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody v-if="listData && listData.length > 0">
                                        <tr v-for="(item, index) in listData" :key="index">
                                            <td v-html="index + pagination.slOffset"></td>
                                            <td>
                                                <span v-html="cn(item, 'department_name','')"></span>
                                            </td>
                                            <td>
                                                <span v-html="cn(item, 'faculty_name','')"></span>
                                            </td>
                                            <td class="text-right">
                                                <span class="d-block" v-if="item.base_fees" v-html="'£ ' + item.base_fees"></span>
                                            </td>

                                            <td class="text-center">

                                                <button @click="editData(item)" class="btn btn-outline-info btn-sm"  style="margin-right: 5px;">
                                                    <edit-icon size="1.5x" class="custom-class"></edit-icon>
                                                </button>

                                                <!-- <button @click="deleteData(item, index)" class="btn btn-outline-danger btn-sm"  style="margin-right: 5px;">
                                                    <trash-2-icon size="1.5x" class="custom-class" style="color:red"></trash-2-icon>
                                                </button> -->
                                            </td>
                                        </tr>
                                    </tbody>
                                    <tbody v-else>
                                        <tr>
                                            <th colspan="7" class="text-center">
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

            </section>
        </div>
        <sidebar-form :show_sidebar="flag.show_right_sidebar_form"  v-on:toggle-sidebar="toggle_right_sidebar_form()" title="Add New Course Fees" >

        <div class="card-body add-edit-form">

            <h5 class="card-title text-primary">
                <span v-if="form.id">Edit Department</span>
                <span v-else>Add Department</span>

                <small class="ml-50">for {{ info.academic_year.session }} academic year</small>
            </h5>

            <div class="add_user_form">
                <div class="form-group">
                    <label for="faculty_id"><b>Academic Year</b> <span class="text-danger">*</span></label>
                    <input type="text" v-model="info.academic_year.session" class="form-control" id="name" disabled>
                </div>
                <div class="form-group">
                    <label for="name"><b>Department Name</b> <span class="text-danger">*</span></label>
                    <input type="text" v-model="form.department_name" class="form-control" id="name" placeholder="Enter Department Name">
                </div>
                <div class="form-group">
                    <label for="faculty_id"><b>Faculty Name</b></label>
                    <treeselect v-model="form.faculty_id" :options="facultyList" placeholder="Select school name" id="faculty_id" autocomplete="off"/>
                </div>
                <div class="form-group">
                    <label for="faculty_id"><b>Base Fees (£)</b></label>
                     <input type="number" v-model="form.base_fees" class="form-control" id="name" placeholder="Enter Department Base Fees">
                </div>
                <div class="form-group">
                    <button type="submit" class="btn btn-success pull-right" v-if="!form.id" @click.prevent="insertFormData()">Save</button>
                    <button type="submit" class="btn btn-success pull-right" v-if="form.id" @click.prevent="updateFormData()">Update</button>
                </div>

            </div>

        </div>
        </sidebar-form>


</main-layout>
</template>

<script>

import MainLayout from '../MainLayout.vue';
import feather from 'feather-icons';
import Treeselect from '@riophae/vue-treeselect';
import SidebarForm from '../../SidebarForm.vue';
// import { EditIcon, Trash2Icon, XIcon } from 'vue-feather-icons'
import { EditIcon, Trash2Icon } from 'vue-feather-icons'
import moment from 'moment';
import { BPagination } from 'bootstrap-vue-next';

// import swal from 'bootstrap-sweetalert';
import Swal from 'sweetalert2'
import Hashids from 'hashids';

export default{
    name: 'CourseTuitionFees',
    metaInfo: {
        titleTemplate:' %s | Courses tuition fees'
    },
    components:{
        MainLayout,
        Treeselect,
        SidebarForm,
        EditIcon,
        Trash2Icon,
        // XIcon,
        BPagination
    },
    data:()=>{
        return {
            saveData: true,
            totalRowCount: 0,
            flag:{
                show_right_sidebar_form:false,
                show_tuition_fees_form:false,
                show_filter:false
            },

            configs: {
                flatpickr_start: {
                    dateFormat: 'd M Y',
                    // minDate: 'today'
                },
                flatpickr_end: {
                    dateFormat: 'd M Y',
                    minDate: ''
                }
            },
            search: {
                faculty_id: null,
                course_type_id: null,
                name: '',
                short_name: '',
                tuition_fees: '',
            },form:{
                id:null,
                department_name:'',
                faculty_name:'',
                faculty_id:null,
                department_id:null,
                base_fees:0
            },
            listData: null,
            facultyList:[],
            courseAllDataList:[],
            list:{
                course_types:[]
            },
            tuitionFeesTableShow: true,
            info:{
                academic_year:{
                    session: 'Loading...'
                }
            },
            list_data_download_url:'#',
        };
    },
    computed: {

    },
    created: async function(){
        this.setup_urls();
    },
    watch: {
    },
    methods:{

        initData: async function(){

            var ref=this;
            var jq=ref.jq();

            try {
                var academic_year_id=ref.hash_id(ref.$route.params.year_id, false)[0];
                if(!academic_year_id) throw "Invalid academic year.";
            }catch(error){
                ref.$router.push('/settings/school-and-course-list');
            }

            let qstr={
                academic_year_id: academic_year_id
            }

            var url=ref.url('api/v1/uclan/ajax/uni_courses_init_data');

            try{

                var res = await jq.get(url, qstr);
                // this.facultyList = res.data.faculties;
                this.list.course_types = res.data.course_types;
                this.info.academic_year=res.data.academic_year;

            }catch(err){
                ref.alert(ref.err_msg(err), 'error');
            }

        },
        toggle_filter : function(){
            this.flag.show_filter=!this.flag.show_filter;
        },
        toggle_right_sidebar_form: function(){
            this.flag.show_right_sidebar_form = !this.flag.show_right_sidebar_form;
            this.clearForm()
        },
        searchData: function() {
            this.getListData()
        },
        ClearSearchData () {
            this.search = {
                faculty_id: null,
                course_type_id: null,
                name: '',
                short_name: '',
                tuition_fees: '',
            }
            this.getListData()
        },
        clearForm: function(){

            this.form = {
                id: '',
                department_name: '',
                base_fees: 0,
                faculty_id: null,
            }

        },

        getListData: async function () {
            var ref=this;
            var jq=ref.jq();

            try {

                ref.wait_me('.user-role-table');

                const params = Object.assign({
                    page: this.pagination.currentPage,
                    per_page: this.pagination.perPage,
                    academic_year_id: ref.hash_id(ref.$route.params.year_id, false)[0]
                }, this.search);

                var res = await jq.get(ref.url('api/v1/uni/ajax/get_academic_wise_department_list'), params);
                this.listData = res.data.list.data
                this.totalRowCount = res.data.total_row_count
                this.paginationData(res.data.list);

            } catch (err) {
                ref.alert(ref.err_msg(err), 'error');
            }
            finally {
                ref.wait_me('.user-role-table', 'hide');
            }
            this.genAcademicYearWiseTuitionTeesDownloadUrl()
        },
        insertFormData: async function () {

            var ref=this;
            var jq=ref.jq();

            ref.form.academic_year_id=ref.hash_id(ref.$route.params.year_id, false)[0];

            try {
                ref.wait_me('.add-edit-form');
                var res = await jq.post(ref.url('api/v1/uni/ajax/store_department_data'), ref.form);
                this.getListData()
                ref.alert(res.msg);
                ref.toggle_right_sidebar_form();
            } catch (err) {
                ref.alert(ref.err_msg(err), 'error');
            }
            finally {
                ref.wait_me('.add-edit-form', 'hide');
            }
        },
        updateFormData: async function () {

            var ref=this;
            var jq=ref.jq();

            ref.form.academic_year_id=ref.hash_id(ref.$route.params.year_id, false)[0];

            try{
                ref.wait_me('.add-edit-form');
    
                var res = await jq.post(ref.url('api/v1/uni/ajax/update_department_data'), ref.form);
                this.getListData()
                ref.alert(res.msg);
                ref.toggle_right_sidebar_form();

            } catch (err) {
                ref.alert(ref.err_msg(err), 'error');
            }
            finally {
                ref.wait_me('.add-edit-form', 'hide');
            }
        },
        editData: function (item) {
            console.log(item);
            var ref=this;
            this.toggle_right_sidebar_form()
            this.saveData = false
            const editItem = {
                id: item.id,
                department_name: item.department_name,
                department_id: item.department_id,
                faculty_id: item.faculty_id,
                faculty_name: item.faculty_name,
                base_fees: item.base_fees,
            }
            this.form=  JSON.parse(JSON.stringify(editItem))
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
        //         html: "Are you sure to delete?",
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
        // deleteDataConfirm: async function(item, index){

        //     var ref=this;
        //     var jq=ref.jq();

        //     var form_data={
        //         id: item.id
        //     }

        //     try{

        //         var res = await jq.post(
        //             ref.url('api/v1/uclan/ajax/delete_course_tuition_fee_data'), form_data
        //         );

        //         this.listData.splice(index, 1);
        //         ref.alert(res.msg);

        //     }catch(err){
        //         ref.alert(ref.err_msg(err), 'error');
        //     }

        // },
        getCourseList: async function () {
            var ref=this;
            var jq=ref.jq();
            try {
                ref.wait_me('.user-role-table');
                var res = await jq.get(ref.url('api/v1/uclan/ajax/get_dropdown_course_list'));
                this.courseAllDataList = res.data.list
            } catch (err) {
                ref.alert(ref.err_msg(err), 'error');
            }
            finally {
                ref.wait_me('.user-role-table', 'hide');
            }
        },
        getFacultyList: async function () {
            var ref=this;
            var jq=ref.jq();
            try {
                var res = await jq.get(ref.url('api/v1/uclan/ajax/get_uni_active_faculty_list'));
                this.facultyList = res.data.list.map(item => {
                    return {
                        id: item.id,
                        label: item.name,
                        faculty_id: item.faculty_id,
                    }
                });
                console.log(this.facultyList)

            } catch (err) {
                ref.alert(ref.err_msg(err), 'error');
            }
        },
        // findCourseListByFacultyId: function(facultyId) {
        //     const courseObjList = this.courseAllDataList.filter(item => item.faculty_id == facultyId)
        //     if (courseObjList) {
        //         this.courseList = courseObjList.map(item => {
        //             return {
        //                 id: item.id,
        //                 label: item.name,
        //             }
        //         })
        //     }
        // },
        genAcademicYearWiseTuitionTeesDownloadUrl: function () {
            var ref=this;
            var jq=this.jq();
            var hash_ids  = new Hashids('sams_pay_export_hash_salt', 30);
            var institute_id = this.cn(this.$store.state, 'site.auth_user.institute_id', null);
            ref.list_data_download_url = ref.url('download/export_academic_year_wise_tuition_fees_list/'+hash_ids.encode(institute_id));
            this.search.auth_id = this.cn(this.$store.state, 'site.auth_user.id', null)
            this.search.academic_year_id = ref.hash_id(ref.$route.params.year_id, false)[0]
            var search_query = jq.param(this.search)
            ref.list_data_download_url += '?' + search_query
        },
    },
    mounted: function(){
        feather.replace();
        this.initData();
        // this.getCourseList();
        this.getFacultyList();
        this.getListData();
        // this.genAcademicYearWiseTuitionTeesDownloadUrl()
    }
}
</script>

<style>
    .v-enter-active,
    .v-leave-active {
    transition: opacity 0.5s ease;
    }

    .v-enter-from,
    .v-leave-to {
    opacity: 0;
    }
</style>
