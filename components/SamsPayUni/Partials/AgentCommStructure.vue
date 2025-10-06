<template>
<div class="row" v-if="comm_structure">
    <div class="col-md-5"></div>
    <div class="col-md-7">
        <sidebar-form
            :show_sidebar="flag.show_comm_structure"
            v-on:toggle-sidebar="toggle_modal_form()"
            title="Assigned Commission Structure"
        >

            <h5>{{ comm_structure.title }} <small>Commission Structure</small></h5>

            <section class="uni-comm-details-section">

                <div class="form-row">
                    <div v-if="cn(comm_structure, 'intake_from', null)" class="col mt-50">
                        <span>Intake Duration</span><br>
                        <strong v-html="comm_structure.intake_from+' - '+comm_structure.intake_to"></strong>
                    </div>
                </div><!--End of info row-->

                <div class="form-row mt-1">
                <div class="col" v-if="cn(comm_structure, 'include_tt_ids.length', null)">
                    <span class="d-block">Included Territories</span>
                    <span class="badge badge-light-success badge-pill mr-25" v-for="tt in get_tts(comm_structure.include_tt_ids)">{{ tt.name }}</span>
                </div>
                <div class="col" v-if="cn(comm_structure, 'exclude_tt_ids.length', null)">
                    <span class="d-block">Excluded Territories</span>
                    <span class="badge badge-light-danger badge-pill mr-25" v-for="tt in get_tts(comm_structure.exclude_tt_ids)">{{ tt.name }}</span>
                </div>
                </div>

                <div class="bg-light-primary p-1 rounded mt-1" v-for="level in comm_structure.levels">
                <h5 class="text-primary border-bottom pb-50">{{ level.label }} Commission Structure</h5>
                <div class="form-row">
                    <div class="col border-right">

                    <span class="d-block">Selected Commission Type</span>
                    <strong class="mr-50" v-html="get_by_id(list.comm_types, level.comm_type).label"></strong>
                    <!-- <strong v-if="level.value_in_amount">(Amount)</strong> -->
                    <!-- <strong v-else>(Percentage)</strong> -->

                    <div v-if="level.comm_type=='flat'" class="mt-50">
                        <span class="d-block" v-if="level.value_in_amount">
                        Commission Amount
                        </span>
                        <span class="d-block" v-else>
                        Commission Percentage
                        </span>
                        <strong v-if="level.value_in_amount">&#163; {{ level.flat_value }}/=</strong>
                        <strong v-else>{{ level.flat_value }}%</strong>
                    </div>

                    <div v-if="level.comm_type!='flat'" class="mt-50">
                        <span class="d-block" v-if="level.value_in_amount">
                        Commission distribution in amount
                        </span>
                        <span class="d-block" v-else>
                        Commission distribution in percentage
                        </span>

                        <table class="table table-sm table-bordered table-hover mt-25">
                            <thead>
                                <tr>
                                    <th class="text-center bg-primary bg-lighten-5 align-middle">Slabs:</th>
                                    <th class="text-center bg-primary bg-lighten-5" v-for="(row, index) in level.slabs">
                                        <strong class="d-block" v-if="row.to">{{ row.from }} - {{ row.to }}</strong>
                                        <strong class="d-block" v-else>{{ row.from }}+</strong>
                                        <strong>Students</strong>
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <th class="text-center align-middle bg-light">
                                        <span v-if="level.value_in_amount">Amounts</span>
                                        <span v-else>Percentages</span>
                                    </th>
                                    <th class="text-center bg-light" v-for="(row, index) in level.slabs">
                                        <strong v-if="level.value_in_amount">
                                        &#163; {{ row.value }}/=
                                        </strong>
                                        <strong v-else>
                                        {{ row.value }}%
                                        </strong>
                                    </th>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <div class="mt-50" v-if="level.comm_based_on">
                        <span>Commission Calculation</span>
                        <strong class="d-block">{{ get_by_id(list.comm_based_on, level.comm_based_on).label }}</strong>
                    </div>

                    <div class="mt-50" v-if="level.scholarship_considaration && level.scholarship_considaration=='after_scholarship'">
                        <span>Scholarship Calculation</span>
                        <strong class="d-block">{{ get_by_id(list.scholarship_considarations, level.scholarship_considaration).label }}</strong>
                    </div>

                    </div>
                    <div class="col">
                    <strong class="d-block mb-50">Exceptional Rules</strong>

                    <h6 v-if="!exp_rules_exists(level)" class="text-warning">
                        <i class="fa fa-info-circle"></i>
                        Found no exceptional rules
                    </h6>

                    <div class="countries-wrapper bg-primary bg-lighten-5 rounded p-50" v-if="cn(level, 'countries.length', null)">
                        <strong>Selected Countries</strong>

                        <div class="country-wrapper p-50 rounded bg-primary bg-lighten-4 mt-50" v-for="(country, country_index) in level.countries">
                        <span class="d-block">Applicable Countries</span>
                        <span class="badge badge-light badge-pill mr-25 text-primary" v-for="c_country in get_countries(country.country_ids)">{{ c_country.name }}</span>
                        <span class="d-block mt-50">Commission Type</span>
                        <strong>
                            {{ get_by_id(list.comm_types, country.comm_type).label }}
                        </strong>

                        <div v-if="country.comm_type=='flat'" class="mt-50">
                            <span class="d-block" v-if="country.value_in_amount">
                            Commission Amount
                            </span>
                            <span class="d-block" v-else>
                            Commission Percentage
                            </span>
                            <strong v-if="country.value_in_amount">&#163; {{ country.flat_value }}/=</strong>
                            <strong v-else>{{ country.flat_value }}%</strong>
                        </div>

                        <div v-if="country.comm_type!='flat'" class="mt-50">
                            <span class="d-block" v-if="country.value_in_amount">
                            Commission distribution in amount
                            </span>
                            <span class="d-block" v-else>
                            Commission distribution in percentage
                            </span>

                            <table class="table table-sm table-bordered table-hover mt-25">
                                <thead>
                                    <tr>
                                        <th class="text-center bg-primary bg-lighten-5 align-middle">Slabs:</th>
                                        <th class="text-center bg-primary bg-lighten-5" v-for="(row, index) in country.slabs">
                                            <strong class="d-block" v-if="row.to">{{ row.from }} - {{ row.to }}</strong>
                                            <strong class="d-block" v-else>{{ row.from }}+</strong>
                                            <strong>Students</strong>
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <th class="text-center align-middle bg-light">
                                            <span v-if="country.value_in_amount">Amounts</span>
                                            <span v-else>Percentages</span>
                                        </th>
                                        <th class="text-center bg-light" v-for="(row, index) in country.slabs">
                                            <strong v-if="country.value_in_amount">
                                            &#163; {{ row.value }}/=
                                            </strong>
                                            <strong v-else>
                                            {{ row.value }}%
                                            </strong>
                                        </th>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        
                        

                        </div> <!-- country-wrapper -->

                    </div> <!-- countries-wrapper -->

                    <div class="course-types-wrapper bg-primary bg-lighten-5 rounded p-50 mt-1" v-if="cn(level, 'course_types.length', null)">
                        <strong>Selected Course Types</strong>

                        <div class="course-type-wrapper p-50 rounded bg-primary bg-lighten-4 mt-50" v-for="(c_type, c_type_index) in level.course_types">
                        <span class="d-block">Applicable Course Types</span>
                        <span class="badge badge-light badge-pill mr-25 text-primary" v-for="ctd in get_course_types(c_type.course_type_ids)">{{ ctd.name }}</span>
                        <span class="d-block mt-50">Commission Type</span>
                        <strong>
                            {{ get_by_id(list.comm_types, c_type.comm_type).label }}
                        </strong>

                        <div v-if="c_type.comm_type=='flat'" class="mt-50">
                            <span class="d-block" v-if="c_type.value_in_amount">
                            Commission Amount
                            </span>
                            <span class="d-block" v-else>
                            Commission Percentage
                            </span>
                            <strong v-if="c_type.value_in_amount">&#163; {{ c_type.flat_value }}/=</strong>
                            <strong v-else>{{ c_type.flat_value }}%</strong>
                        </div>

                        <div v-if="c_type.comm_type!='flat'" class="mt-50">
                            <span class="d-block" v-if="c_type.value_in_amount">
                            Commission distribution in amount
                            </span>
                            <span class="d-block" v-else>
                            Commission distribution in percentage
                            </span>

                            <table class="table table-sm table-bordered table-hover mt-25">
                                <thead>
                                    <tr>
                                        <th class="text-center bg-primary bg-lighten-5 align-middle">Slabs:</th>
                                        <th class="text-center bg-primary bg-lighten-5" v-for="(row, index) in c_type.slabs">
                                            <strong class="d-block" v-if="row.to">{{ row.from }} - {{ row.to }}</strong>
                                            <strong class="d-block" v-else>{{ row.from }}+</strong>
                                            <strong>Students</strong>
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <th class="text-center align-middle bg-light">
                                            <span v-if="c_type.value_in_amount">Amounts</span>
                                            <span v-else>Percentages</span>
                                        </th>
                                        <th class="text-center bg-light" v-for="(row, index) in c_type.slabs">
                                            <strong v-if="c_type.value_in_amount">
                                            &#163; {{ row.value }}/=
                                            </strong>
                                            <strong v-else>
                                            {{ row.value }}%
                                            </strong>
                                        </th>
                                    </tr>
                                </tbody>
                            </table>
                        </div>               

                        </div> <!-- country-wrapper -->

                    </div> <!-- course-types-wrapper -->

                    <div class="course-wrapper bg-primary bg-lighten-5 rounded p-50 mt-1" v-if="cn(level, 'courses.length', null)">
                        <strong>Selected Courses</strong>

                        <div class="course-wrapper p-50 rounded bg-primary bg-lighten-4 mt-50" v-for="(course, course_index) in level.courses">
                        <span class="d-block">Applicable Courses</span>
                        <span class="badge badge-light badge-pill mr-25 text-primary" v-for="ctd in get_courses(course.course_ids)">{{ ctd.name }}</span>
                        <span class="d-block mt-50">Commission Type</span>
                        <strong>
                            {{ get_by_id(list.comm_types, course.comm_type).label }}
                        </strong>

                        <div v-if="course.comm_type=='flat'" class="mt-50">
                            <span class="d-block" v-if="course.value_in_amount">
                            Commission Amount
                            </span>
                            <span class="d-block" v-else>
                            Commission Percentage
                            </span>
                            <strong v-if="course.value_in_amount">&#163; {{ course.flat_value }}/=</strong>
                            <strong v-else>{{ course.flat_value }}%</strong>
                        </div>

                        <div v-if="course.comm_type!='flat'" class="mt-50">
                            <span class="d-block" v-if="course.value_in_amount">
                            Commission distribution in amount
                            </span>
                            <span class="d-block" v-else>
                            Commission distribution in percentage
                            </span>

                            <table class="table table-sm table-bordered table-hover mt-25">
                                <thead>
                                    <tr>
                                        <th class="text-center bg-primary bg-lighten-5 align-middle">Slabs:</th>
                                        <th class="text-center bg-primary bg-lighten-5" v-for="(row, index) in course.slabs">
                                            <strong class="d-block" v-if="row.to">{{ row.from }} - {{ row.to }}</strong>
                                            <strong class="d-block" v-else>{{ row.from }}+</strong>
                                            <strong>Students</strong>
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <th class="text-center align-middle bg-light">
                                            <span v-if="course.value_in_amount">Amounts</span>
                                            <span v-else>Percentages</span>
                                        </th>
                                        <th class="text-center bg-light" v-for="(row, index) in course.slabs">
                                            <strong v-if="course.value_in_amount">
                                            &#163; {{ row.value }}/=
                                            </strong>
                                            <strong v-else>
                                            {{ row.value }}%
                                            </strong>
                                        </th>
                                    </tr>
                                </tbody>
                            </table>
                        </div>               

                        </div> <!-- course-wrapper -->

                    </div> <!-- course-wrapper -->

                    <div class="partner-colleges-wrapper bg-primary bg-lighten-5 rounded p-50 mt-1" v-if="cn(level, 'partner_colleges.length', null)">
                        <strong>Selected Partner Colleges</strong>

                        <div class="partner-college-wrapper p-50 rounded bg-primary bg-lighten-4 mt-50" v-for="(pc, pc_index) in level.partner_colleges">
                        <span class="d-block">Applicable Partner Colleges</span>
                        <span class="badge badge-light badge-pill mr-25 text-primary" v-for="pcd in get_partner_colleges(pc.partner_college_ids)">{{ pcd.name }}</span>
                        <span class="d-block mt-50">Commission Type</span>
                        <strong>
                            {{ get_by_id(list.comm_types, pc.comm_type).label }}
                        </strong>

                        <div v-if="pc.comm_type=='flat'" class="mt-50">
                            <span class="d-block" v-if="pc.value_in_amount">
                            Commission Amount
                            </span>
                            <span class="d-block" v-else>
                            Commission Percentage
                            </span>
                            <strong v-if="pc.value_in_amount">&#163; {{ pc.flat_value }}/=</strong>
                            <strong v-else>{{ pc.flat_value }}%</strong>
                        </div>

                        <div v-if="pc.comm_type!='flat'" class="mt-50">
                            <span class="d-block" v-if="pc.value_in_amount">
                            Commission distribution in amount
                            </span>
                            <span class="d-block" v-else>
                            Commission distribution in percentage
                            </span>

                            <table class="table table-sm table-bordered table-hover mt-25">
                                <thead>
                                    <tr>
                                        <th class="text-center bg-primary bg-lighten-5 align-middle">Slabs:</th>
                                        <th class="text-center bg-primary bg-lighten-5" v-for="(row, index) in pc.slabs">
                                            <strong class="d-block" v-if="row.to">{{ row.from }} - {{ row.to }}</strong>
                                            <strong class="d-block" v-else>{{ row.from }}+</strong>
                                            <strong>Students</strong>
                                        </th>
                                    </tr>
                                </thead> 
                                <tbody>  
                                    <tr>
                                        <th class="text-center align-middle bg-light">
                                            <span v-if="pc.value_in_amount">Amounts</span>
                                            <span v-else>Percentages</span>
                                        </th>
                                        <th class="text-center bg-light" v-for="(row, index) in pc.slabs">
                                            <strong v-if="pc.value_in_amount">
                                            &#163; {{ row.value }}/=
                                            </strong>
                                            <strong v-else>
                                            {{ row.value }}%
                                            </strong>
                                        </th>
                                    </tr>
                                </tbody> 
                            </table>
                        </div>
                        
                        <!-- <div class="mt-50">
                            <span class="d-block">Include Domicile</span>
                            <span v-if="pc.include_domicile" class="badge badge-success badge-pill">Yes</span>
                            <span v-else class="badge badge-danger badge-pill">No</span>
                        </div> -->

                        </div> <!-- partner-college-wrapper -->

                    </div> <!-- partner-colleges-wrapper -->
                    
                    </div>
                </div>
                </div>

                <div class="pathway-wrapper bg-light-primary p-1 rounded mt-1" v-if="cn(comm_structure, 'pathway.active', null)">
                    <h5 class="text-primary border-bottom pb-50">Pathway Commission</h5>
                    <div class="form-row">
                    <template v-for="(pp, pp_index) in comm_structure.pathway.providers">
                    <div class="col-4" v-if="pp.active">
                        <div class="bg-primary bg-lighten-5 rounded p-50">
                        <div>
                            Pathway Provider: <strong>{{ pp.name }}</strong>
                        </div>
                        <div>
                            Commission: <strong>{{ pp.in_amount?'&#163;':'' }}{{ pp.value }}{{ pp.in_amount?'':'%' }}</strong>
                        </div>              
                        </div>
                    </div>
                    </template>
                    </div>
                </div>

                <div class="form-row  mt-1">
                <div class="col">
                    <div v-if="cn(comm_structure, 'visa_only.active', null)">
                    <span class="d-block">Post App Support Commission (In {{ comm_structure.visa_only.in_amount?'Amount':'Percentage' }})</span>
                    <strong>
                        {{ comm_structure.visa_only.in_amount?'&#163;':'' }}
                        {{ comm_structure.visa_only.value }}
                        {{ comm_structure.visa_only.in_amount?'':'%' }}
                    </strong>
                    </div>
                    <!-- <div v-if="cn(comm_structure, 'pathway.active', null)">
                    <span class="d-block">Pathway Commission (In {{ comm_structure.pathway.in_amount?'Amount':'Percentage' }})</span>
                    <strong>
                        {{ comm_structure.pathway.in_amount?'&#163;':'' }}
                        {{ comm_structure.pathway.value }}
                        {{ comm_structure.pathway.in_amount?'':'%' }}
                    </strong>
                    </div> -->
                </div>
                </div>


                <!-- <div class="row mt-1 border-top pt-1">
                <div class="col text-right">
                    Added By <strong v-html="active_comm.creator.name"></strong>
                    On <strong v-html="dDate(active_comm.created_at)"></strong>
                </div>
                </div> -->

            </section>

        </sidebar-form>
    </div>
</div>
</template>

<script>

import SidebarForm from '../../SidebarFormLighterBlue';

export default {
    components:{
        SidebarForm
    },
    data(){
        return {
            comm_structure: null,
            flag:{
                show_comm_structure: false
            },
            list:{
                comm_types:[
                    {id: 'flat', label:'Flat'},
                    {id: 'incremental', label:'Incremental'},
                    {id: 'cumulative', label:'Cumulative'}
                ],
                comm_based_on:[
                    {id:'total_fees',label:'Total Fees'},
                    {id:'net_fees',label:'Net Fees'},
                    {id:'base_fees',label:'Base Fees'}
                ],
                scholarship_considarations:[
                    {id:'before_scholarship',label:'Before Scholarship'},
                    {id:'after_scholarship',label:'After Scholarship'}
                ],
                old_courses:[],
				intakes: [],
				course_levels:[],
				regions: [],
				countries:[],
				agents:[],
				territories:[],
				uni_comm_configs:null,
				course_types:[],
				partner_colleges:[]
            }
        };
    },
    methods:{
        toggle_modal_form: function(){
            this.comm_structure=null;
            this.flag.show_comm_structure=false;
        },
        show_comm_structure: function(comm_structure){
            this.comm_structure=comm_structure;
            this.flag.show_comm_structure=true;
        },
        get_tts: function(tt_ids){

            if(tt_ids && tt_ids.length){
                return this.list.territories.filter(row=>{
                return tt_ids.includes(row.id);
                });
            }else{
                return [];
            }

        },
        get_by_id: function(list, id){
            return list.find(i=>i.id==id);
        },
        get_countries: function(country_ids){

            if(country_ids && country_ids.length){
                return this.list.countries.filter(row=>{
                return country_ids.includes(row.id);
                });
            }else{
                return [];
            }

        },
        get_course_types: function(ids){

            if(ids && ids.length){
                return this.list.course_types.filter(row=>{
                return ids.includes(row.id);
                });
            }else{
                return [];
            }

        },
        get_courses: function(ids){

            if(ids && ids.length){
                return this.list.old_courses.filter(row=>{
                return ids.includes(row.id);
                });
            }else{
                return [];
            }

        },
        get_partner_colleges: function(ids){

            if(ids && ids.length){
                return this.list.partner_colleges.filter(row=>{
                    return ids.includes(row.id);
                });
            }else{
                return [];
            }

        },
        exp_rules_exists: function(level){

            let ref=this;

            let total={
                country: ref.cn(level, 'countries.length', 0),
                course_type: ref.cn(level, 'course_types.length', 0),
                course: ref.cn(level, 'courses.length', 0),
                partner_colleges: ref.cn(level, 'partner_colleges.length', 0)
            };

            //console.log(total);

            if(total.country > 0 || total.course_type > 0 || total.course > 0 || total.partner_colleges) return true;
            else return false;

        },
        load_old_courses: async function(){

            let ref=this;
            let ucomm=this.active_comm.parsed_comm_configs;

            let course_ids=[];

            ucomm.levels.forEach(level=>{
                level.courses.forEach(course=>{
                course_ids=[...course_ids, ...course.course_ids];
                });
            });

            if(!course_ids) return;

            var jq=ref.jq();
            var url=ref.url('api/v1/uni/ajax/ucomm_old_courses');

            console.log('course_ids', course_ids);

            var qstr={
                course_ids: course_ids
            }

            try{
                
                var res=await jq.get(url, qstr);
                ref.list.old_courses=res.data.old_courses;

                console.log('old courses', ref.list.old_courses);

            }catch(err){
                console.log(err);
            }

        },
        init_data: async function(){

            var ref=this;
            var jq=ref.jq();
            var url=ref.url('api/v1/uni/ajax/commission_type_init_data');

            ref.wait_me('.uni-comm-details-section');

            try{
                var res=await jq.get(url);
                ref.list.intakes=res.data.intakes;
                ref.list.course_levels=res.data.course_levels;
                ref.list.regions=res.data.regions;
                ref.list.countries=res.data.countries;
                ref.list.agents=res.data.agents;
                ref.list.territories=res.data.territories;
                ref.list.course_types=res.data.course_types;
                ref.list.partner_colleges=res.data.partner_colleges;
            }catch(err){
                console.log(ref.err_msg(err));
            }finally{
                ref.wait_me('.uni-comm-details-section', 'hide');
            }

        }
    },
    created: function(){
        this.setup_urls();
    },
    mounted: function(){
        this.init_data();
    }
}
</script>