<template>
<section class="region-list">
    <main-layout>        
        <div class="content-header row">
            <div class="content-header-left col-md-9 col-12 mb-2">
                <div class="row breadcrumbs-top">
                    <div class="col-12">
                        <!-- <h2 class="content-header-title float-left mb-0">Gateway</h2> -->
                        <h5 class="content-header-title float-left mt-50">Import Courses</h5>
                        <div class="breadcrumb-wrapper">
                            <ol class="breadcrumb">
                                <li class="breadcrumb-item">
                                    <router-link to="/">Dashboard</router-link>
                                </li>
                                <li class="breadcrumb-item active">
                                    <router-link to="/settings/school-and-course-list">Schools and Course List</router-link>
                                </li>
                                <li class="breadcrumb-item active">
                                    <router-link :to="`/settings/school-related-courses/${$route.params.hash_ids}`">Faculty Related Courses</router-link>
                                </li>
                                <li class="breadcrumb-item active">Import {{ info.school.name }} Related Courses</li>
                            </ol>
                        </div>
                    </div>
                </div>
            </div>
        </div>
                
        <div class="row course-edit-form" v-if="this.editItem">
            <div class="col-md-6"></div>
            <div class="col-md-6">
                <sidebar-form 
                    :show_sidebar="show_modal_form"
                    v-on:toggle-sidebar="toggle_modal_form()"
                    title="Edit Course"
                    >
                    <div class="mb-1">
                        <h5 class="">
                            <span class="align-middle">Edit Course</span>
                        </h5>
                    </div>
                    <div class="flex-grow-1 wait_me_edit_form">
                        <div class="row">
                            <div class="col-12">
                                <div class="form-group">
                                    <label for="course_name"><b>Course Name</b> <span class="text-danger">*</span></label>
                                    <input type="text" v-model="editItem.name" class="form-control" id="course_name" placeholder="Enter course name">
                                </div>
                            </div>
                            <div class="col-12">
                                <div class="form-group">
                                    <label for="course_code"><b>Course Code</b> <span class="text-danger">*</span></label>
                                    <input type="text" v-model="editItem.short_name" class="form-control" id="course_code" placeholder="Enter course code">
                                </div>
                            </div>

                            <div class="col-12">
                                <div class="form-group">
                                    <label for="course_type"><b>Course Type</b> <span class="text-danger">*</span></label>
                                    <treeselect v-model="editItem.course_type_id" :options="map_course_types" placeholder="Select Course Type" id="course_type" autocomplete="off"/>
                                </div>
                            </div>
                            
                            <div class="col-12">
                                <button type="button" class="btn btn-success mr-1" @click.prevent="updateFormData()">Update</button>
                            </div>
                        </div>
                    </div>
                </sidebar-form>
            </div>
        </div>

            <div class="content-body">
                 <!-- Dropzone section start -->
                <section id="dropzone-examples"> 

                    <div class="row">
                        <div class="col-12">
                            <div class="card" v-show="!excelFileImported">
                                <div class="card-header">
                                    <h4 class="card-title">Add Lists From Agents Through EXCEL File Upload</h4>
                                </div>
                                <div class="card-body">
                                    <div class="row">

                                        <div class="col-6 guideline_div">
                                            <div class="row">
                                                <div class="card">
                                                    <div class="card-body">
                                                        <h4 class="card-title m-0">Guidelines:</h4>
                                                    </div>
                                                    <div class="card-body">
                                                        <p class="card-text">1.<a :href="url('static/import_school_multiple_courses_sample_v1.xlsx')"> Click here to download the sample excel file</a>.</p>
                                                        <p class="card-text">2. Please don't remove the header section in the excel.</p>
                                                        <p class="card-text">3. The example data is dummy for your understanding. This is just to guide you how to fill up the form. Please remove that example data.</p>
                                                        <p class="card-text">4. Please keep the date format as it is in the sample data.</p>
                                                        <p class="card-text">5. Fill up the file</p>
                                                        <p class="card-text">6. Reupload the completed file</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div class="col-6 dropzone-section">
                                            <button @click="clearDropzone()" id="clear-dropzone" class="btn btn-outline-primary mb-1">
                                                <i data-feather="trash" class="mr-25"></i>
                                                <span class="align-middle">Clear Dropzone</span>
                                            </button>
                                            <vue-dropzone 
                                                ref="agent_list_upload_dropzone"
                                                class="dropzone dropzone-area"
                                                id="dpz-remove-all-thumb"
                                                @vdropzone-success="vsuccess"
                                                @vdropzone-error="verror"
                                                :uploadMultiple=false
                                                :duplicateCheck=false
                                                :useCustomSlot=true
                                                :options="dropzone_configs"
                                                v-on:vdropzone-sending="sendingEvent"
                                                >
                                                <div class="dropzone-custom-content">
                                                    <h1 class="dropzone-custom-title text-primary">Click to upload.</h1>
                                                    <h2 class="dropzone-custom-title text-primary">Maximum 500 rows</h2>
                                                </div>
                                            </vue-dropzone>
                                        </div>

                                    </div>

                                </div>
                            </div>
                            <div class="card wait_me_to_process" v-show="excelFileImported">
                                <!-- <div class="card-header">
                                    <h4 class="card-title">Email already exist</h4>
                                </div> -->
                                <div class="card-body">
                                    <!-- <div v-for="(item, index) in importedList" :key="index">
                                        <p><span class="badge badge-dark" v-if="item.duplicate_item == 1">{{ item.email }}</span></p>
                                    </div> -->
                                    <button @click="remove_and_re_upload()" class="btn btn-danger mb-2">Remove All Data</button>

                                    <button @click="processToUploadData(importedList)" class="btn btn-success mb-2 pull-right">Process To Upload Data</button>                                    
                                    
                                    <div class="table-responsive">
                                        <table class="table table-hover" id="uni_agent_multiple_student_upload">
                                            <thead>
                                                <tr>
                                                    <th>#</th>
                                                    <th>Course Name</th>
                                                    <th>Course Code</th>
                                                    <th>Course Type</th>
                                                    <th>Action</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                <tr v-for="(item, index) in importedList" :key="index">
                                                    <td v-html="index + 1"></td>
                                                    <td>
                                                        <div @click="editData(index, item)">
                                                            <span v-html="item.name" class="mr-1"></span>
                                                        </div>
                                                    </td>
                                                    <td>
                                                        <span @click="editData(index, item)" v-html="item.short_name" class="mr-1"></span>

                                                        <i v-if="item.dup_course_code" class="fa fa-exclamation-triangle text-warning" v-tooltip="'Duplicate Course Code'"></i>

                                                    </td>
                                                    <td v-html="item.course_type.name"></td>

                                                    <td>
                                                        <button @click="editData(index, item)" class="btn btn-outline-info btn-sm mr-1">
                                                            <i v-tooltip="'Edit'" class="fa fa-pencil" aria-hidden="true"></i>
                                                        </button>
                                                        <button @click="deleteItem(index)" class="btn btn-outline-danger btn-sm">
                                                            <i v-tooltip="'Delete'" class="fa fa-trash" aria-hidden="true"></i>
                                                        </button>
                                                    </td>
                                                </tr>
                                            </tbody>
                                        </table>
                                        <!-- <button @click="processToUploadData(importedList)" class="btn btn-success mb-2 pull-right">Process To Upload Data</button> -->
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div> 

                </section> 
            </div>    
    </main-layout>
</section>
</template>

<script>

import vue2Dropzone from 'vue2-dropzone'
import 'vue2-dropzone/dist/vue2Dropzone.min.css'
import MainLayout from '../MainLayout.vue';
import feather from 'feather-icons';
import swal from 'bootstrap-sweetalert';
import SidebarForm from '../../SidebarForm';
// import flatPickr from 'vue-flatpickr-component';
import Treeselect from '@riophae/vue-treeselect';
import Swal from 'sweetalert2';
// import moment from 'moment';

export default{
    name: 'AddAgentMultipleStudent',
    components:{
        MainLayout,
        vueDropzone: vue2Dropzone,
        SidebarForm,
        // flatPickr,
        Treeselect
    },
    data:()=>{
        return {
            saveData: true,
            excelFileImported: false,
            success: false,
            importedList: [],
            dropzone_configs: {},
            intake_id: '',
            show_modal_form: false,
            editItem: {},
            configs: {
                flatpickr: {
                    dateFormat: 'd M Y',
                    maxDate: new Date()
                },        
                flatpickr2: {
                    dateFormat: 'd M Y',
                    mode: "range"
                }        
            },
            intakeList:[],
            intakeDataList:[],
            list:{
                course_types:[]
            },
            intakeInfo:{
                name: 'Loading...'
            },
            countryList: [],
            info:{
                school:{
                    id: null,
                    name: 'Loading...'
                }
            }
        };
    },
    methods:{
        sendingEvent(file, xhr, formData){
            formData.append('school_id', this.hash_id(this.$route.params.hash_ids, false)[0]);
        },
        init_data: async function(){

            var ref=this;
            var jq=ref.jq();
            var url=ref.url('api/v1/uclan/ajax/mulitiple_course_import_init_data');

            let qstr={
                school_id: ref.info.school.id
            };

            try{

                var res=await jq.get(url, qstr);

                ref.info.school.name=res.data.school.name;
                ref.list.course_types=res.data.course_types;

            }catch(err){
                ref.alert(ref.err_msg(err), 'error');
            }

        },
        dropzoneOptions: function () {
            var ref = this;
            ref.dropzone_configs = {
                url: ref.url('api/v1/uclan/ajax/import_school_multiple_courses'),
                thumbnailWidth: 200,
                addRemoveLinks: true,
                multipleUpload: false,
                maxFiles: 1,
                acceptedFiles: '.xls,.xlsx',
                headers: {
                    'Authorization': 'Bearer '+ localStorage.getItem('uni_api_token'),
                    'Access-Control-Allow-Origin': '*'
                }
            }
        },
        vsuccess: function (file, response) {
            // swal(response.msg, "", "success")
            this.importedList = response.data.imported_list.map((item, index) => {
                const mapData = {
                    index: index
                }
                return Object.assign({}, item, mapData)
            });
            this.$refs.agent_list_upload_dropzone.removeAllFiles();
            this.excelFileImported = true;

        },
        verror: function (file, response) {
            swal(response.msg, "", "danger")
        },
        clearDropzone: function () {
            this.$refs.agent_list_upload_dropzone.removeAllFiles();
        },
        deleteItem: function (index) {
            swal({
                title: "Are you sure?",
                text: "Press Yes to confirm or Cancel",
                type: "warning",
                showCancelButton: true,
                cancelButtonClass: "btn-light",
                confirmButtonClass: "btn-danger",
                confirmButtonText: "Yes",
                cancelButtonText: "Cancel",
            }, (isConfirm)=>{

                if(!isConfirm) return;
                this.importedList.splice(index, 1);                

            });
        },
        toggle_modal_form: function(){
            this.show_modal_form = !this.show_modal_form;
        },
        editData: function(index, item){
            this.editItem = JSON.parse(JSON.stringify(item));
            this.editItem.index=index;
            this.show_modal_form = !this.show_modal_form;
        },
        updateFormData: async function(){

            var ref=this;
            var jq=ref.jq();

            let dup_course_exists=await ref.check_dup_course_code(ref.editItem);

            if(dup_course_exists){

                ref.alert('Unable to update due to course code already exists in database record', 'error');

                return;

            }else{

                let imported_dup_exists=ref.importedList.find((item, index)=>{
                    return (item.short_name==ref.editItem.short_name && index!=ref.editItem.index);
                });

                if(imported_dup_exists){

                    ref.alert('Unable to update due to course code already exists in imported record', 'error');

                    return;

                }

            }

            ref.importedList[ref.editItem.index].name=ref.editItem.name;
            ref.importedList[ref.editItem.index].short_name=ref.editItem.short_name;
            ref.importedList[ref.editItem.index].course_type_id=ref.editItem.course_type_id;
            ref.importedList[ref.editItem.index].course_type=ref.list.course_types.find(item=>{
                return item.id==ref.editItem.course_type_id;
            });

            ref.importedList[ref.editItem.index].dup_course_code=false;

            ref.show_modal_form =false;
            ref.editItem={};
           
        },
        processToUploadData: async function (data) {

            var ref=this;
            var jq=ref.jq();

            let dup_course_exists=data.find(item=>{
                return item.dup_course_code==true;
            });

            if(dup_course_exists){

                ref.alert('Please remove or update duplicate course code', 'error');
                return;

            }

            try{

                var formData = {
                    uni_courses: data
                }

                ref.wait_me('.wait_me_to_process');

                var res = await jq.post(ref.url("api/v1/uclan/ajax/store_multiple_imported_courses"), formData);

                ref.alert(res.msg);

                this.$router.push('/settings/school-related-courses/' + this.$route.params.hash_ids);

                this.excelFileImported=false;

            } catch (err) {
                ref.alert(ref.err_msg(err), 'error');
            }
            finally {
                ref.wait_me('.wait_me_to_process', 'hide');
            }

        },
        remove_and_re_upload: function(){

            swal({
                title: "Are you sure you want to remove the data?",
                text: "Press Yes to Confirm or Cancel",
                type: "warning",
                showCancelButton: true,
                cancelButtonClass: "btn-light",
                confirmButtonClass: "btn-danger",
                confirmButtonText: "Yes",
                cancelButtonText: "Cancel",
            }, (isConfirm)=>{

                if(isConfirm) this.excelFileImported = false;              

            });
             
        },
        check_school_exists: function(){

            var ref=this;
            var jq=ref.jq();

            try{

                if(!ref.$route.params.hash_ids){
                    throw "Invalid school id.";
                }

                var school_id=ref.hash_id(ref.$route.params.hash_ids, false)[0];
                if(!school_id) throw "Invalid school id.";
                ref.info.school.id=school_id;

            }catch(error){
                ref.alert(ref.err_msg(error), 'error');
                ref.$router.push('/settings/school-and-course-list');
            }

        },
        check_dup_course_code: async function(edited_data){

            var ref=this;
            var jq=ref.jq();
            var url=ref.url('api/v1/uclan/ajax/check_duplicate_course_code');

            ref.wait_me('.sidebar-form');

            try{

                var res=await jq.get(url, edited_data);
                return res.data.duplicate_exists;

            }catch(err){
                ref.alert(ref.err_msg(err), 'error');
            }finally{
                ref.wait_me('.sidebar-form', 'hide')
            }

        }
    },
    computed:{
        map_course_types: function(){

            let ref=this;

            return ref.list.course_types.map(item=>{
                return {
                    id: item.id,
                    label: item.name
                }
            });

        }
    },
    created(){

        this.setup_urls();
        this.check_school_exists();
        this.dropzoneOptions()
        this.init_data();

    },
    mounted: async function(){

        feather.replace();

    }

}
</script>

<style>
    @import '../../../static/vuexy/app-assets/vendors/css/file-uploaders/dropzone.min.css';
    @import '../../../static/vuexy/app-assets/css/plugins/forms/form-file-uploader.css';

    #uni_agent_multiple_student_upload tr td{
        margin: 0;
        padding: 5px 0px;
        text-align: center;
    }
    #uni_agent_multiple_student_upload tr th{
        margin: 0;
        text-align: center;
        padding: 10px 5px;
    }
</style>