<template>
<section id="course-tf-academic-year">

    <div class="card">
        <div class="card-body p-0">

            <div class="row mx-50 mt-50">
                <div class="col">
                    <h3>Academic Years (Courses)</h3>                    
                </div>
            </div>

            <div class="table-responsive">
                <table class="table table-sm academic-years-table">
                    <thead>
                        <tr>
                            <th>SL</th>
                            <th>Session</th>
                            <!-- <th>Start Year</th>
                            <th>End Year</th> -->
                            <th class="text-center">Courses</th>
                            <th class="text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody v-if="academic_years && academic_years.length > 0">
                        <tr v-for="(row, index) in academic_years" :key="index">
                            <td v-html="index + pagination.slOffset" width="3%"></td>
                            <td>
                                <span @click="goto_academic_year_courses(row)" class="active-link font-weight-bolder" v-html="row.session"></span>
                            </td>
                            <!-- <td v-html="row.start_year"></td>
                            <td v-html="row.end_year"></td> -->
                            <td class="text-center">
                                <span @click="goto_academic_year_courses(row)" v-if="row.related_courses" class="badge badge-pill badge-light-primary hand" v-html="row.related_courses"></span>
                            </td>
                            <td class="text-center">

                                <button @click="goto_academic_year_courses(row)" class="btn btn-outline-info btn-sm"  style="margin-right: 5px;">
                                    <search-icon size="1.5x" class="custom-class"></search-icon>
                                </button>
                                
                                <!-- <button @click="editData(item)" class="btn btn-outline-info btn-sm"  style="margin-right: 5px;">
                                    <edit-icon size="1.5x" class="custom-class"></edit-icon>
                                </button>

                                <button @click="deleteData(item, index)" class="btn btn-outline-danger btn-sm"  style="margin-right: 5px;">
                                    <trash-2-icon size="1.5x" class="custom-class" style="color:red"></trash-2-icon>
                                </button> -->

                            </td>
                        </tr>
                    </tbody>
                    <tbody v-else>
                        <tr>
                            <th colspan="7" class="text-center">
                                <span v-if="academic_years === null" >Processing...</span>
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
</template>

<script>

import feather from 'feather-icons';
import { BPagination } from 'bootstrap-vue-next';
import { EditIcon, Trash2Icon, SearchIcon  } from 'vue-feather-icons'

export default {
    name: 'AcademicYearWiseCourses',
    components:{
        BPagination,
        EditIcon,
        Trash2Icon,
        SearchIcon
    },
    data:()=>{
        return {
            search:'',
            total_academic_years: 0,
            academic_years: null
        }
    },
    methods:{
        searchData: function() {
            this.fetch_academic_years();
        },
        fetch_academic_years: async function(){

            let ref=this;
            let jq=ref.jq();
            let url=ref.url('api/v1/uni/ajax/academic_years');

            try {
                ref.wait_me('.academic-years-table');

                const params = Object.assign({ page: this.pagination.currentPage, per_page: this.pagination.perPage }, this.search)
                var res = await jq.get(url, params);
                this.academic_years = res.data.list.data
                this.total_academic_years = res.data.total_row_count
                this.paginationData(res.data.list);

            } catch (err) {
                ref.alert(ref.err_msg(err), 'error');
            }
            finally {
                ref.wait_me('.academic-years-table', 'hide');
            }

        },
        goto_academic_year_courses: function(row){

            var ref=this;

            let year_id=ref.hash_id(row.id);
            this.$router.push(`school-and-course-list/${year_id}`);

        }
    },
    created: async function(){
        this.setup_urls();
    },
    mounted: function(){
        feather.replace();
        this.fetch_academic_years();
    }
}
</script>